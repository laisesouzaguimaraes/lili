import { describe, it, expect } from 'vitest';
import { disciplinasPorPeriodo, regras, sem_requisitos } from '@/data/disciplinas';

function atualiza_liberadas(selecionadas: Set<number>): Set<number> {
  const liberadas = new Set<number>();
  for (let idx of sem_requisitos) {
    if (!selecionadas.has(idx)) liberadas.add(idx);
  }
  for (let regra of regras) {
    if (regra.requisitos.every(r => selecionadas.has(r))) {
      if (!selecionadas.has(regra.libera)) liberadas.add(regra.libera);
    }
  }
  return liberadas;
}

describe('Rastreador de Disciplinas', () => {
  describe('Disciplinas sem requisitos', () => {
    it('deve ter 17 disciplinas sem requisitos inicialmente liberadas', () => {
      const selecionadas = new Set<number>();
      const liberadas = atualiza_liberadas(selecionadas);
      expect(liberadas.size).toBe(17);
    });

    it('deve conter todas as disciplinas sem requisitos na lista de liberadas', () => {
      const selecionadas = new Set<number>();
      const liberadas = atualiza_liberadas(selecionadas);
      for (let idx of sem_requisitos) {
        expect(liberadas.has(idx)).toBe(true);
      }
    });
  });

  describe('Regras de pré-requisitos', () => {
    it('deve liberar algProgramacao (4) ao concluir icc (0)', () => {
      const selecionadas = new Set([0]);
      const liberadas = atualiza_liberadas(selecionadas);
      expect(liberadas.has(4)).toBe(true);
    });

    it('deve liberar calculoVV (5) ao concluir calculoI (1)', () => {
      const selecionadas = new Set([1]);
      const liberadas = atualiza_liberadas(selecionadas);
      expect(liberadas.has(5)).toBe(true);
    });

    it('deve liberar algLinearComputacional (6) ao concluir gaal (2)', () => {
      const selecionadas = new Set([2]);
      const liberadas = atualiza_liberadas(selecionadas);
      expect(liberadas.has(6)).toBe(true);
    });

    it('deve liberar aeds (9) ao concluir algProgramacao (4)', () => {
      const selecionadas = new Set([4]);
      const liberadas = atualiza_liberadas(selecionadas);
      expect(liberadas.has(9)).toBe(true);
    });

    it('deve liberar computacaoGrafica (31) ao concluir algLinearComputacional (6) E aeds (9)', () => {
      const selecionadas = new Set([6]);
      let liberadas = atualiza_liberadas(selecionadas);
      expect(liberadas.has(31)).toBe(false);

      const selecionadas2 = new Set([6, 9]);
      liberadas = atualiza_liberadas(selecionadas2);
      expect(liberadas.has(31)).toBe(true);
    });
  });

  describe('Disciplinas concluídas', () => {
    it('não deve listar disciplina concluída como liberada', () => {
      const selecionadas = new Set([0]);
      const liberadas = atualiza_liberadas(selecionadas);
      expect(liberadas.has(0)).toBe(false);
    });

    it('deve remover disciplina da lista de liberadas ao ser marcada como concluída', () => {
      const selecionadas = new Set<number>();
      let liberadas = atualiza_liberadas(selecionadas);
      expect(liberadas.has(0)).toBe(true);

      selecionadas.add(0);
      liberadas = atualiza_liberadas(selecionadas);
      expect(liberadas.has(0)).toBe(false);
    });
  });

  describe('Cascata de pré-requisitos', () => {
    it('deve liberar múltiplas disciplinas em cascata', () => {
      const selecionadas = new Set([0]);
      let liberadas = atualiza_liberadas(selecionadas);
      expect(liberadas.has(4)).toBe(true);

      selecionadas.add(4);
      liberadas = atualiza_liberadas(selecionadas);
      expect(liberadas.has(9)).toBe(true);
      expect(liberadas.has(20)).toBe(true);
    });
  });

  describe('Organização por períodos', () => {
    it('deve ter 8 períodos', () => {
      expect(Object.keys(disciplinasPorPeriodo).length).toBe(8);
    });

    it('deve ter 4 disciplinas no 1º período', () => {
      expect(disciplinasPorPeriodo[1].length).toBe(4);
    });

    it('deve ter 5 disciplinas no 2º período', () => {
      expect(disciplinasPorPeriodo[2].length).toBe(5);
    });

    it('deve ter 5 disciplinas no 3º período', () => {
      expect(disciplinasPorPeriodo[3].length).toBe(5);
    });

    it('deve ter 5 disciplinas no 4º período', () => {
      expect(disciplinasPorPeriodo[4].length).toBe(5);
    });

    it('deve ter 6 disciplinas no 5º período', () => {
      expect(disciplinasPorPeriodo[5].length).toBe(6);
    });

    it('deve ter 5 disciplinas no 6º período', () => {
      expect(disciplinasPorPeriodo[6].length).toBe(5);
    });

    it('deve ter 5 disciplinas no 7º período', () => {
      expect(disciplinasPorPeriodo[7].length).toBe(5);
    });

    it('deve ter 9 disciplinas no 8º período', () => {
      expect(disciplinasPorPeriodo[8].length).toBe(9);
    });

    it('deve ter 44 disciplinas no total', () => {
      const total = Object.values(disciplinasPorPeriodo).reduce(
        (acc, disciplinas) => acc + disciplinas.length,
        0
      );
      expect(total).toBe(44);
    });

    it('cada disciplina deve ter um período válido', () => {
      Object.entries(disciplinasPorPeriodo).forEach(([periodo, disciplinas]) => {
        disciplinas.forEach((disc) => {
          expect(disc.periodo).toBe(parseInt(periodo));
        });
      });
    });
  });

  describe('Estrutura de dados', () => {
    it('deve ter 27 regras de pré-requisitos', () => {
      expect(regras.length).toBe(27);
    });

    it('deve ter 17 disciplinas sem requisitos', () => {
      expect(sem_requisitos.length).toBe(17);
    });

    it('todas as regras devem ter requisitos e libera definidos', () => {
      regras.forEach((regra) => {
        expect(Array.isArray(regra.requisitos)).toBe(true);
        expect(regra.requisitos.length).toBeGreaterThan(0);
        expect(typeof regra.libera).toBe('number');
      });
    });
  });
});
