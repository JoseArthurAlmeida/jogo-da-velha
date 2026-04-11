export type Jogador = 'X' | 'O';
type Celula = Jogador | null;

export class Tabuleiro {
    private grid: Celula[];

    constructor() {
        this.grid = Array(9).fill(null);
    }

    getGrid(): Celula[] {
        return [...this.grid];
    }

    obterMovimentosDisponiveis(): number[] {
        return this.grid
            .map((valor, index) => valor === null ? index : null)
            .filter((index): index is number => index !== null);
    }

    fazerJogada(posicao: number, jogador: Jogador): boolean {
        if (posicao < 0 || posicao > 8) return false;

        if (this.grid[posicao] === null) {
            this.grid[posicao] = jogador;
            return true;
        }
        return false;
    }

    verificarStatus(): Jogador | 'Empate' | null {
        const condicoesVitoria: [number, number, number][] = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        for (let linha of condicoesVitoria) {
            const [a, b, c] = linha;
            if (this.grid[a] && this.grid[a] === this.grid[b] && this.grid[a] === this.grid[c]) {
                return this.grid[a];
            }
        }

        if (!this.grid.includes(null)) {
            return 'Empate';
        }

        return null;
    }

    reiniciar(): void {
        this.grid = Array(9).fill(null);
    }
}