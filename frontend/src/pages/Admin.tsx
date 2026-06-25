import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { ClipboardList, HeartHandshake, PawPrint } from 'lucide-react';
import { api } from '../api/api';
import { useToast } from '../contexts/ToastContext';
import { AdoptionRequest, Animal, AnimalSex, AnimalStatus, PaginatedResponse, RescueReport } from '../types';
import { adoptionStatusLabel, animalSexLabel, animalStatusLabel, rescueStatusLabel } from '../utils/statusLabels';

type AdminTab = 'animals' | 'adoptions' | 'rescues';

const emptyAnimal = {
  name: '',
  species: '',
  breed: '',
  age: '',
  size: '',
  sex: 'UNKNOWN' as AnimalSex,
  description: '',
  status: 'AVAILABLE' as AnimalStatus,
  imageUrl: ''
};

export function Admin() {
  const [activeTab, setActiveTab] = useState<AdminTab>('animals');
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [adoptions, setAdoptions] = useState<AdoptionRequest[]>([]);
  const [reports, setReports] = useState<RescueReport[]>([]);
  const [form, setForm] = useState(emptyAnimal);
  const [editingId, setEditingId] = useState<string | null>(null);
  const { showToast } = useToast();

  async function loadData() {
    const [animalsResponse, adoptionsResponse, reportsResponse] = await Promise.all([
      api.get<PaginatedResponse<Animal>>('/animals', { params: { limit: 100 } }),
      api.get<AdoptionRequest[]>('/adoptions'),
      api.get<RescueReport[]>('/rescue-reports')
    ]);
    setAnimals(animalsResponse.data.data);
    setAdoptions(adoptionsResponse.data);
    setReports(reportsResponse.data);
  }

  useEffect(() => {
    loadData();
  }, []);

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      updateField('imageUrl', String(reader.result));
      showToast('Imagem carregada com sucesso.');
    };
    reader.onerror = () => showToast('Não foi possível carregar a imagem.', 'error');
    reader.readAsDataURL(file);
  }

  async function handleAnimalSubmit(event: FormEvent) {
    event.preventDefault();

    const payload = {
      ...form,
      age: form.age ? Number(form.age) : undefined,
      imageUrl: form.imageUrl || undefined,
      breed: form.breed || undefined,
      description: form.description || undefined
    };

    try {
      if (editingId) {
        await api.put(`/animals/${editingId}`, payload);
        showToast('Animal atualizado com sucesso.');
      } else {
        await api.post('/animals', payload);
        showToast('Animal cadastrado com sucesso.');
      }

      setForm(emptyAnimal);
      setEditingId(null);
      loadData();
    } catch {
      showToast('Não foi possível salvar o animal. Confira os dados informados.', 'error');
    }
  }

  function startEdit(animal: Animal) {
    setEditingId(animal.id);
    setActiveTab('animals');
    setForm({
      name: animal.name,
      species: animal.species,
      breed: animal.breed || '',
      age: animal.age?.toString() || '',
      size: animal.size,
      sex: animal.sex || 'UNKNOWN',
      description: animal.description || '',
      status: animal.status,
      imageUrl: animal.imageUrl || ''
    });
  }

  async function removeAnimal(id: string) {
    const confirmed = window.confirm('Deseja realmente remover este animal?');

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/animals/${id}`);
      showToast('Animal removido com sucesso.');
      loadData();
    } catch {
      showToast('Não foi possível remover o animal.', 'error');
    }
  }

  async function updateAdoption(id: string, status: 'APPROVED' | 'REJECTED') {
    try {
      await api.patch(`/adoptions/${id}/status`, { status });
      showToast(status === 'APPROVED' ? 'Solicitação aprovada.' : 'Solicitação rejeitada.');
      loadData();
    } catch {
      showToast('Não foi possível alterar esta solicitação.', 'error');
    }
  }

  async function updateReport(id: string, status: string) {
    try {
      await api.patch(`/rescue-reports/${id}/status`, { status });
      showToast('Status do resgate atualizado.');
      loadData();
    } catch {
      showToast('Não foi possível atualizar o resgate.', 'error');
    }
  }

  return (
    <section className="admin-page">
      <div className="page-heading admin-heading">
        <div>
          <span className="eyebrow">Gestão</span>
          <h1>Área administrativa</h1>
          <p>Cadastre animais, analise solicitações abertas e acompanhe registros de resgate.</p>
        </div>
      </div>

      <div className="admin-tabs" role="tablist" aria-label="Seções administrativas">
        <button className={activeTab === 'animals' ? 'active' : ''} type="button" onClick={() => setActiveTab('animals')}>
          <PawPrint size={18} />
          Animais
          <span>{animals.length}</span>
        </button>
        <button className={activeTab === 'adoptions' ? 'active' : ''} type="button" onClick={() => setActiveTab('adoptions')}>
          <HeartHandshake size={18} />
          Adoções
          <span>{adoptions.length}</span>
        </button>
        <button className={activeTab === 'rescues' ? 'active' : ''} type="button" onClick={() => setActiveTab('rescues')}>
          <ClipboardList size={18} />
          Resgates
          <span>{reports.length}</span>
        </button>
      </div>

      {activeTab === 'animals' && (
        <div className="split">
          <form className="form-card admin-form" onSubmit={handleAnimalSubmit}>
            <div className="section-title">
              <h2>{editingId ? 'Editar animal' : 'Cadastrar animal'}</h2>
              {editingId && <button className="ghost" type="button" onClick={() => { setEditingId(null); setForm(emptyAnimal); }}>Cancelar edição</button>}
            </div>

            <div className="form-grid">
              <label>Nome<input value={form.name} onChange={(event) => updateField('name', event.target.value)} required /></label>
              <label>Espécie<input value={form.species} onChange={(event) => updateField('species', event.target.value)} required /></label>
              <label>Raça<input value={form.breed} onChange={(event) => updateField('breed', event.target.value)} /></label>
              <label>Idade<input type="number" value={form.age} onChange={(event) => updateField('age', event.target.value)} /></label>
              <label>Porte<input value={form.size} onChange={(event) => updateField('size', event.target.value)} required /></label>
              <label>Sexo
                <select value={form.sex} onChange={(event) => updateField('sex', event.target.value)}>
                  <option value="UNKNOWN">Não informado</option>
                  <option value="MALE">Macho</option>
                  <option value="FEMALE">Fêmea</option>
                </select>
              </label>
              <label>Status
                <select value={form.status} onChange={(event) => updateField('status', event.target.value)}>
                  <option value="AVAILABLE">Disponível</option>
                  <option value="ADOPTED">Adotado</option>
                  <option value="IN_TREATMENT">Em tratamento</option>
                </select>
              </label>
              <label>Imagem URL<input type="url" value={form.imageUrl.startsWith('data:image/') ? '' : form.imageUrl} onChange={(event) => updateField('imageUrl', event.target.value)} /></label>
              <label>Upload de imagem<input accept="image/*" type="file" onChange={handleImageUpload} /></label>
            </div>

            {form.imageUrl && (
              <div className="image-preview">
                <img src={form.imageUrl} alt="Prévia do animal" />
              </div>
            )}

            <label>Descrição<textarea value={form.description} onChange={(event) => updateField('description', event.target.value)} /></label>
            <button type="submit">{editingId ? 'Salvar alterações' : 'Cadastrar animal'}</button>
          </form>

          <div className="panel">
            <div className="section-title">
              <h2>Animais cadastrados</h2>
              <span className="muted">{animals.length} registros</span>
            </div>
            <div className="stack-list">
              {animals.map((animal) => (
                <article className="list-item actions animal-row" key={animal.id}>
                  <div>
                    <strong>{animal.name}</strong>
                    <p>{animal.species} • {animal.size} • {animal.sex ? animalSexLabel[animal.sex] : 'Não informado'}</p>
                    <span className={`status-chip animal-${animal.status.toLowerCase()}`}>{animalStatusLabel[animal.status]}</span>
                  </div>
                  <div>
                    <button type="button" onClick={() => startEdit(animal)}>Editar</button>
                    <button className="danger" type="button" onClick={() => removeAnimal(animal.id)}>Remover</button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'adoptions' && (
        <div className="panel">
          <div className="section-title">
            <h2>Solicitações de adoção</h2>
            <span className="muted">{adoptions.length} registros</span>
          </div>

          {adoptions.length === 0 ? (
            <div className="empty-state">Nenhuma solicitação de adoção registrada.</div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Usuário</th>
                    <th>Animal</th>
                    <th>Mensagem</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {adoptions.map((adoption) => (
                    <tr key={adoption.id}>
                      <td>{adoption.user?.name}</td>
                      <td>
                        <div className="admin-animal-cell">
                          <div className="admin-animal-thumb">
                            {adoption.animal.imageUrl ? (
                              <img src={adoption.animal.imageUrl} alt={adoption.animal.name} />
                            ) : (
                              <HeartHandshake size={20} />
                            )}
                          </div>
                          <div>
                            <strong>{adoption.animal.name}</strong>
                            <span>{adoption.animal.species} • {adoption.animal.size}</span>
                          </div>
                        </div>
                      </td>
                      <td>{adoption.message || 'Sem mensagem'}</td>
                      <td><span className={`status-chip adoption-${adoption.status.toLowerCase()}`}>{adoptionStatusLabel[adoption.status]}</span></td>
                      <td className="row-actions">
                        <button
                          type="button"
                          disabled={adoption.status !== 'PENDING'}
                          onClick={() => updateAdoption(adoption.id, 'APPROVED')}
                        >
                          Aprovar
                        </button>
                        <button
                          className="danger"
                          type="button"
                          disabled={adoption.status !== 'PENDING'}
                          onClick={() => updateAdoption(adoption.id, 'REJECTED')}
                        >
                          Rejeitar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'rescues' && (
        <div className="panel">
          <div className="section-title">
            <h2>Registros de resgate</h2>
            <span className="muted">{reports.length} registros</span>
          </div>
          <div className="stack-list">
            {reports.map((report) => (
              <article className="list-item actions" key={report.id}>
                <div>
                  <strong>{report.location}</strong>
                  <p>{report.description}</p>
                  <span className="muted">{report.user?.name}</span>
                </div>
                <div className="rescue-actions">
                  <span className={`status-chip rescue-${report.status.toLowerCase()}`}>{rescueStatusLabel[report.status]}</span>
                  <select value={report.status} onChange={(event) => updateReport(report.id, event.target.value)}>
                    <option value="OPEN">Aberto</option>
                    <option value="RESCUED">Resgatado</option>
                    <option value="CANCELED">Cancelado</option>
                  </select>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
