import Pessoa from "./Pessoa.js";
declare class Professor extends Pessoa {
    private numldFuncionario;
    constructor(_nome: string, _cpf: number, _email: string, _numldFuncionario: number);
    getnumldFuncionario(): number;
    setnumldFuncionario(_numldFuncionario: number): void;
    darAula(): void;
}
export default Professor;
//# sourceMappingURL=Professor.d.ts.map