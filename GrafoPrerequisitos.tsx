import { useEffect, useRef } from 'react';
import { Network } from 'vis-network';
import { DataSet } from 'vis-data';
import { disciplinas_ids, regras } from '@/data/disciplinas';

interface GrafoPrerequisitosProps {
  selecionadas: Set<number>;
  liberadas: Set<number>;
}

export function GrafoPrerequisitos({ selecionadas, liberadas }: GrafoPrerequisitosProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const networkRef = useRef<Network | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Criar nós (vértices) para cada disciplina
    const nodes = new DataSet(
      disciplinas_ids.map((nome, idx) => {
        let color = '#cccccc'; // Bloqueada
        let borderWidth = 2;
        let borderColor = '#999999';

        if (selecionadas.has(idx)) {
          color = '#3498db'; // Concluída (azul)
          borderWidth = 3;
          borderColor = '#2980b9';
        } else if (liberadas.has(idx)) {
          color = '#2ecc71'; // Liberada (verde)
          borderWidth = 2;
          borderColor = '#27ae60';
        }

        return {
          id: idx,
          label: nome,
          title: nome,
          color: {
            background: color,
            border: borderColor,
            highlight: {
              background: color,
              border: borderColor,
            },
          },
          borderWidth: borderWidth,
          font: {
            size: 11,
            color: '#fff',
            face: 'Arial',
            bold: {
              size: 12,
            },
            multi: false,
          },
          shape: 'box',
          margin: {
            top: 8,
            right: 8,
            bottom: 8,
            left: 8,
          },
          widthConstraint: {
            maximum: 120,
          },
        };
      })
    );

    // Criar arestas (edges) baseadas nas regras de pré-requisitos
    const edges = new DataSet(
      regras.map((regra, idx) => {
        const requisitos = regra.requisitos;
        const libera = regra.libera;

        // Criar uma aresta de cada requisito para a disciplina que é liberada
        return requisitos.map((req, i) => ({
          id: `${idx}-${i}`,
          from: req,
          to: libera,
          arrows: {
            to: {
              enabled: true,
              scaleFactor: 0.5,
              type: 'arrow',
            },
          },
          color: {
            color: '#888888',
            highlight: '#ff0000',
          },
          smooth: {
            enabled: true,
            type: 'curvedCW',
            roundness: 0.2,
          },
          font: {
            size: 10,
            align: 'middle',
            color: '#666666',
          },
          width: 2,
        }));
      }).flat()
    );

    // Configuração da rede
    const data = {
      nodes: nodes,
      edges: edges,
    };

    const options: any = {
      physics: {
        enabled: true,
        stabilization: {
          iterations: 200,
          fit: true,
        },
        barnesHut: {
          gravitationalConstant: -26000,
          centralGravity: 0.3,
          springLength: 250,
          springConstant: 0.04,
          damping: 0.5,
        },
      },
      interaction: {
        navigationButtons: true,
        keyboard: true,
        zoomView: true,
        dragView: true,
        hover: true,
      },
      layout: {
        randomSeed: 42,
      },
    };

    // Criar ou atualizar a rede
    if (networkRef.current) {
      networkRef.current.setData(data);
      networkRef.current.setOptions(options);
    } else {
      networkRef.current = new Network(containerRef.current, data, options);
    }

    // Limpar ao desmontar
    return () => {
      if (networkRef.current) {
        networkRef.current.destroy();
        networkRef.current = null;
      }
    };
  }, [selecionadas, liberadas]);

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-4">
      <h2 className="text-2xl font-bold text-slate-900 mb-4">Grafo de Pré-requisitos</h2>
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '700px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          backgroundColor: '#f9f9f9',
        }}
      />
      <div className="mt-4 text-sm text-slate-600">
        <p><strong>Legenda:</strong></p>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>
            <span className="inline-block w-4 h-4 bg-blue-500 rounded mr-2 border-2 border-blue-700"></span>
            Concluída
          </li>
          <li>
            <span className="inline-block w-4 h-4 bg-green-500 rounded mr-2 border-2 border-green-700"></span>
            Liberada
          </li>
          <li>
            <span className="inline-block w-4 h-4 bg-gray-400 rounded mr-2 border-2 border-gray-600"></span>
            Bloqueada
          </li>
        </ul>
      </div>
      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-sm text-blue-900">
        <strong>Dica:</strong> Passe o mouse sobre os nós para ver o nome completo da disciplina. As setas indicam a direção dos pré-requisitos.
      </div>
    </div>
  );
}
