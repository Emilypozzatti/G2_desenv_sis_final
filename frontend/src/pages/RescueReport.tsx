import { ClipboardList, MapPin } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { api } from '../api/api';
import { useToast } from '../contexts/ToastContext';
import { RescueReport as RescueReportType } from '../types';
import { rescueStatusLabel } from '../utils/statusLabels';

export function RescueReport() {
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [reports, setReports] = useState<RescueReportType[]>([]);
  const { showToast } = useToast();

  async function loadReports() {
    const response = await api.get<RescueReportType[]>('/rescue-reports/me');
    setReports(response.data);
  }

  useEffect(() => {
    loadReports();
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    try {
      await api.post('/rescue-reports', { description, location });
      setDescription('');
      setLocation('');
      showToast('Registro de resgate criado com sucesso.');
      loadReports();
    } catch {
      showToast('Não foi possível criar o registro de resgate.', 'error');
    }
  }

  return (
    <section>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Resgate</span>
          <h1>Registrar resgate</h1>
          <p>Informe animais encontrados ou em situação de risco para acompanhamento da equipe.</p>
        </div>
      </div>

      <div className="split">
        <form className="form-card admin-form" onSubmit={handleSubmit}>
          <div className="section-title">
            <h2>Novo registro</h2>
            <ClipboardList size={22} />
          </div>
          <label>
            Descrição
            <textarea value={description} onChange={(event) => setDescription(event.target.value)} required />
          </label>
          <label>
            Localização
            <input value={location} onChange={(event) => setLocation(event.target.value)} required />
          </label>
          <button type="submit">Registrar ocorrência</button>
        </form>

        <div className="panel">
          <div className="section-title">
            <h2>Meus registros</h2>
            <span className="muted">{reports.length} registros</span>
          </div>

          {reports.length === 0 ? (
            <div className="empty-state">Você ainda não registrou nenhum resgate.</div>
          ) : (
            <div className="stack-list">
              {reports.map((report) => (
                <article className="list-item rescue-card" key={report.id}>
                  <div>
                    <strong><MapPin size={16} /> {report.location}</strong>
                    <p>{report.description}</p>
                  </div>
                  <span className={`status-chip rescue-${report.status.toLowerCase()}`}>{rescueStatusLabel[report.status]}</span>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
