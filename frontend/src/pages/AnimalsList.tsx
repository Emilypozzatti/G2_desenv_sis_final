import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/api';
import { Animal, PaginatedResponse } from '../types';
import { animalSexLabel, animalStatusLabel } from '../utils/statusLabels';

export function AnimalsList() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [size, setSize] = useState('');
  const [status, setStatus] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  async function loadAnimals(nextPage = page) {
    setLoading(true);
    const response = await api.get<PaginatedResponse<Animal>>('/animals', {
      params: {
        name: name || undefined,
        species: species || undefined,
        size: size || undefined,
        status: onlyAvailable ? 'AVAILABLE' : status || undefined,
        page: nextPage,
        limit: 6
      }
    });
    setAnimals(response.data.data);
    setPage(response.data.meta.page);
    setTotalPages(response.data.meta.totalPages);
    setLoading(false);
  }

  useEffect(() => {
    loadAnimals(1);
  }, []);

  function handleFilter(event: FormEvent) {
    event.preventDefault();
    loadAnimals(1);
  }

  function changePage(nextPage: number) {
    if (nextPage < 1 || nextPage > totalPages) {
      return;
    }

    loadAnimals(nextPage);
  }

  return (
    <section>
      <div className="page-heading">
        <div>
          <h1>Animais disponíveis para adoção</h1>
          <p>Consulte animais resgatados e acompanhe o status de cada um.</p>
        </div>
      </div>

      <form className="filters" onSubmit={handleFilter}>
        <input placeholder="Buscar por nome" value={name} onChange={(event) => setName(event.target.value)} />
        <input placeholder="Espécie" value={species} onChange={(event) => setSpecies(event.target.value)} />
        <input placeholder="Porte" value={size} onChange={(event) => setSize(event.target.value)} />
        <select value={status} onChange={(event) => setStatus(event.target.value)} disabled={onlyAvailable}>
          <option value="">Todos os status</option>
          <option value="AVAILABLE">Disponível</option>
          <option value="ADOPTED">Adotado</option>
          <option value="IN_TREATMENT">Em tratamento</option>
        </select>
        <button type="submit">
          <Search size={16} />
          Filtrar
        </button>
      </form>

      {loading ? (
        <div className="page-message">Carregando animais...</div>
      ) : (
        <>
          <div className="animal-grid">
            {animals.map((animal) => (
              <article className="animal-card" key={animal.id}>
                <div className="animal-image">
                  {animal.imageUrl ? <img src={animal.imageUrl} alt={animal.name} /> : <span>Sem imagem</span>}
                  <span className={`status-chip animal-${animal.status.toLowerCase()}`}>{animalStatusLabel[animal.status]}</span>
                </div>
                <div className="animal-info">
                  <div>
                    <h2>{animal.name}</h2>
                    <p>{animal.species}</p>
                  </div>
                  <div className="animal-meta">
                    <span>{animal.size}</span>
                    <span>{animal.sex ? animalSexLabel[animal.sex] : 'Não informado'}</span>
                  </div>
                  <Link className="button ghost animal-action" to={`/animais/${animal.id}`}>Ver detalhes</Link>
                </div>
              </article>
            ))}
          </div>

          <div className="pagination">
            <button type="button" disabled={page === 1} onClick={() => changePage(page - 1)} title="Página anterior">
              <ChevronLeft size={18} />
            </button>
            <span>Página {page} de {totalPages}</span>
            <button type="button" disabled={page === totalPages} onClick={() => changePage(page + 1)} title="Próxima página">
              <ChevronRight size={18} />
            </button>
          </div>
        </>
      )}
    </section>
  );
}
