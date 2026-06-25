import { CalendarDays, HeartHandshake } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/api';
import { AdoptionRequest } from '../types';
import { adoptionStatusLabel } from '../utils/statusLabels';

export function MyAdoptions() {
  const [adoptions, setAdoptions] = useState<AdoptionRequest[]>([]);

  useEffect(() => {
    api.get<AdoptionRequest[]>('/adoptions/me').then((response) => setAdoptions(response.data));
  }, []);

  return (
    <section>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Acompanhamento</span>
          <h1>Minhas solicitações</h1>
          <p>Veja o andamento dos pedidos de adoção que você enviou.</p>
        </div>
      </div>

      {adoptions.length === 0 ? (
        <div className="empty-state">Você ainda não enviou nenhuma solicitação de adoção.</div>
      ) : (
        <div className="request-grid">
          {adoptions.map((adoption) => (
            <article className="request-card" key={adoption.id}>
              <div className="request-media">
                {adoption.animal.imageUrl ? <img src={adoption.animal.imageUrl} alt={adoption.animal.name} /> : <HeartHandshake size={28} />}
              </div>
              <div className="request-content">
                <div className="section-title">
                  <h2>{adoption.animal.name}</h2>
                  <span className={`status-chip adoption-${adoption.status.toLowerCase()}`}>{adoptionStatusLabel[adoption.status]}</span>
                </div>
                <p>{adoption.animal.species} • {adoption.animal.size}</p>
                <span className="muted">
                  <CalendarDays size={15} />
                  {new Date(adoption.createdAt).toLocaleDateString('pt-BR')}
                </span>
                <Link className="button ghost" to={`/animais/${adoption.animal.id}`}>Ver animal</Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
