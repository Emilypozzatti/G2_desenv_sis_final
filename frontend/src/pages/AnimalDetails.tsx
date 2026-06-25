import { CalendarDays, HeartHandshake, MapPin, PawPrint, Ruler } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/api';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Animal } from '../types';
import { animalSexLabel, animalStatusLabel } from '../utils/statusLabels';

export function AnimalDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [animal, setAnimal] = useState<Animal | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get<Animal>(`/animals/${id}`).then((response) => setAnimal(response.data));
  }, [id]);

  async function handleAdoption(event: FormEvent) {
    event.preventDefault();

    try {
      await api.post('/adoptions', { animalId: id, message });
      showToast('Solicitação enviada com sucesso.');
      setMessage('');
    } catch {
      showToast('Não foi possível enviar a solicitação.', 'error');
    }
  }

  if (!animal) {
    return <div className="page-message">Carregando detalhes...</div>;
  }

  return (
    <section className="animal-detail-page">
      <div className="details-image">
        {animal.imageUrl ? <img src={animal.imageUrl} alt={animal.name} /> : <span>Sem imagem</span>}
      </div>

      <div className="details-info panel">
        <div className="detail-header">
          <div>
            <span className="eyebrow">{animal.species}</span>
            <h1>{animal.name}</h1>
          </div>
          <span className={`status-chip animal-${animal.status.toLowerCase()}`}>{animalStatusLabel[animal.status]}</span>
        </div>

        <div className="info-grid">
          <div className="info-tile">
            <MapPin size={18} />
            <span>Raça</span>
            <strong>{animal.breed || 'Não informada'}</strong>
          </div>
          <div className="info-tile">
            <CalendarDays size={18} />
            <span>Idade</span>
            <strong>{animal.age ?? 'Não informada'}</strong>
          </div>
          <div className="info-tile">
            <Ruler size={18} />
            <span>Porte</span>
            <strong>{animal.size}</strong>
          </div>
          <div className="info-tile">
            <PawPrint size={18} />
            <span>Sexo</span>
            <strong>{animal.sex ? animalSexLabel[animal.sex] : 'Não informado'}</strong>
          </div>
        </div>

        <div className="description-box">
          <h2>Sobre o animal</h2>
          <p>{animal.description || 'Sem descrição cadastrada.'}</p>
        </div>

        {user && animal.status === 'AVAILABLE' ? (
          <form className="adoption-box" onSubmit={handleAdoption}>
            <div>
              <h2>Solicitar adoção</h2>
              <p>Envie uma mensagem contando por que deseja adotar este animal.</p>
            </div>
            <label>
              Mensagem
              <textarea value={message} onChange={(event) => setMessage(event.target.value)} />
            </label>
            <button type="submit">
              <HeartHandshake size={18} />
              Enviar solicitação
            </button>
          </form>
        ) : (
          <div className="adoption-box disabled-box">
            <h2>Adoção indisponível</h2>
            <p>Entre com sua conta ou escolha um animal disponível para enviar uma solicitação.</p>
            {!user && <Link className="button" to="/login">Entrar para solicitar</Link>}
          </div>
        )}
      </div>
    </section>
  );
}
