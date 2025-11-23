import { disciplinasPorPeriodo } from '@/data/disciplinas';
import { CheckCircle2, Circle, Lock } from 'lucide-react';

interface TabelaPeriodosProps {
  selecionadas: Set<number>;
  liberadas: Set<number>;
  onToggleDisciplina: (idx: number) => void;
}

export function TabelaPeriodos({
  selecionadas,
  liberadas,
  onToggleDisciplina,
}: TabelaPeriodosProps) {
  const getStatusDisciplina = (idx: number) => {
    if (selecionadas.has(idx)) return 'concluida';
    if (liberadas.has(idx)) return 'liberada';
    return 'bloqueada';
  };

  const getIcone = (status: string) => {
    switch (status) {
      case 'concluida':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'liberada':
        return <Circle className="w-5 h-5" />;
      default:
        return <Lock className="w-5 h-5" />;
    }
  };

  const getCor = (status: string) => {
    switch (status) {
      case 'concluida':
        return 'bg-blue-100 border-blue-300 text-blue-900';
      case 'liberada':
        return 'bg-green-100 border-green-300 text-green-900';
      default:
        return 'bg-gray-100 border-gray-300 text-gray-500 opacity-60 cursor-not-allowed';
    }
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Disciplinas por Período</h2>

      <div className="space-y-6">
        {Object.entries(disciplinasPorPeriodo).map(([periodo, disciplinas]) => (
          <div key={periodo} className="border rounded-lg p-4 bg-slate-50">
            <h3 className="text-lg font-bold text-slate-800 mb-4">
              {periodo}º Período
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-200 border-b-2 border-slate-400">
                    <th className="border border-slate-300 px-4 py-2 text-left font-semibold text-slate-700">
                      Status
                    </th>
                    <th className="border border-slate-300 px-4 py-2 text-left font-semibold text-slate-700">
                      Disciplina
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {disciplinas.map((disc) => {
                    const status = getStatusDisciplina(disc.id);
                    const podeClicar = status !== 'bloqueada';

                    return (
                      <tr
                        key={disc.id}
                        className={`border border-slate-300 hover:bg-slate-100 transition-colors ${
                          podeClicar ? 'cursor-pointer' : ''
                        }`}
                        onClick={() => podeClicar && onToggleDisciplina(disc.id)}
                      >
                        <td
                          className={`border border-slate-300 px-4 py-3 text-center ${getCor(
                            status
                          )}`}
                        >
                          <div className="flex justify-center">
                            {getIcone(status)}
                          </div>
                        </td>
                        <td
                          className={`border border-slate-300 px-4 py-3 font-medium ${getCor(
                            status
                          )} ${
                            status === 'concluida' ? 'line-through' : ''
                          }`}
                        >
                          {disc.nome}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-900">
          <strong>Dica:</strong> Clique em uma disciplina liberada para marcá-la como concluída.
          Disciplinas bloqueadas ficarão disponíveis quando seus pré-requisitos forem atendidos.
        </p>
      </div>
    </div>
  );
}
