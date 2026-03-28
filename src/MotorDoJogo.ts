export type Jogador = 'X' | 'O' | null;

export class Tabuleiro {
    private grid: Jogador[];

    constructor() {
        this.grid = Array(9).fill(null);
    }

    getGrid(): Jogador[] {
        return this.grid;
    }

    obterMovimentosDisponiveis(): number[] {
        return this.grid
            .map((valor, index) => (valor === null ? index : -1))
            .filter((index) => index !== -1);
    }

    fazerJogada(posicao: number, jogador: Jogador): boolean {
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

        if (this.obterMovimentosDisponiveis().length === 0) {
            return 'Empate';
        }

        return null;
    }

    reiniciar(): void {
        this.grid = Array(9).fill(null);
    }
}