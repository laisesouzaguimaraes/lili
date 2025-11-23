import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { TabelaPeriodos } from '@/components/TabelaPeriodos';
import { GrafoPrerequisitos } from '@/components/GrafoPrerequisitos';
import { regras, sem_requisitos } from '@/data/disciplinas';

export default function Home() {
  const [selecionadas, setSelecionadas] = useState<Set<number>>(() => {
    const saved = localStorage.getItem('disciplinas_selecionadas');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  const [liberadas, setLiberadas] = useState<Set<number>>(new Set());
  const [mostrarGrafo, setMostrarGrafo] = useState(false);

  // Atualizar disciplinas liberadas quando selecionadas mudam
  useEffect(() => {
    const novasLiberadas = new Set<number>();
    for (let idx of sem_requisitos) {
      if (!selecionadas.has(idx)) novasLiberadas.add(idx);
    }
    for (let regra of regras) {
      if (regra.requisitos.every(r => selecionadas.has(r))) {
        if (!selecionadas.has(regra.libera)) novasLiberadas.add(regra.libera);
      }
    }
    setLiberadas(novasLiberadas);
    localStorage.setItem('disciplinas_selecionadas', JSON.stringify(Array.from(selecionadas)));
  }, [selecionadas]);

  const toggleConcluida = (idx: number) => {
    const novasSelecionadas = new Set(selecionadas);
    if (novasSelecionadas.has(idx)) {
      novasSelecionadas.delete(idx);
    } else {
      novasSelecionadas.add(idx);
    }
    setSelecionadas(novasSelecionadas);
  };

  const limparTodas = () => {
    setSelecionadas(new Set());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Rastreador de Disciplinas</h1>
          <p className="text-slate-600">
            Acompanhe suas disciplinas concluídas e veja quais estão liberadas para cursar
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
            <div className="text-sm text-blue-600 font-medium">Concluídas</div>
            <div className="text-3xl font-bold text-blue-700 mt-2">{selecionadas.size}</div>
          </div>
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6">
            <div className="text-sm text-green-600 font-medium">Liberadas</div>
            <div className="text-3xl font-bold text-green-700 mt-2">{liberadas.size}</div>
          </div>
          <div className="bg-slate-50 border-2 border-slate-200 rounded-lg p-6">
            <div className="text-sm text-slate-600 font-medium">Total</div>
            <div className="text-3xl font-bold text-slate-700 mt-2">44</div>
          </div>
        </div>

        {/* Controles */}
        <div className="mb-6 flex gap-4">
          <Button
            onClick={limparTodas}
            variant="outline"
            className="border-slate-300 hover:bg-slate-100"
          >
            Limpar Todas
          </Button>
          <Button
            onClick={() => setMostrarGrafo(!mostrarGrafo)}
            className="bg-slate-700 hover:bg-slate-800 text-white"
          >
            {mostrarGrafo ? 'Ocultar Grafo' : 'Mostrar Grafo'}
          </Button>
        </div>

        {/* Tabela de Períodos */}
        <div className="mb-8">
          <TabelaPeriodos
            selecionadas={selecionadas}
            liberadas={liberadas}
            onToggleDisciplina={toggleConcluida}
          />
        </div>

        {/* Grafo de Pré-requisitos */}
        {mostrarGrafo && (
          <div className="mb-8">
            <GrafoPrerequisitos selecionadas={selecionadas} liberadas={liberadas} />
          </div>
        )}
      </div>
    </div>
  );
}
