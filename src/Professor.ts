import Pessoa from "./Pessoa.js";

class Professor extends Pessoa{
    private numldFuncionario: number;

    constructor(
        _nome: string,
        _cpf: number,
        _email: string,
        _numldFuncionario: number
    ){
         super(_nome, _cpf, _email); //chama o construtor da classse base(PESSOA)
        this.numldFuncionario = _numldFuncionario;
    }

     public getnumldFuncionario(): number{
        return this.numldFuncionario;
    }
    public setnumldFuncionario(_numldFuncionario: number): void{
        this.numldFuncionario = _numldFuncionario;
    }
    public darAula(): void{
        console.log(`O professor ${this.getNome()} está dando aula`);
    }
}

export default Professor;