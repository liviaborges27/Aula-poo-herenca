import Pessoa from "./Pessoa.js";
class Professor extends Pessoa {
    numldFuncionario;
    constructor(_nome, _cpf, _email, _numldFuncionario) {
        super(_nome, _cpf, _email); //chama o construtor da classse base(PESSOA)
        this.numldFuncionario = _numldFuncionario;
    }
    getnumldFuncionario() {
        return this.numldFuncionario;
    }
    setnumldFuncionario(_numldFuncionario) {
        this.numldFuncionario = _numldFuncionario;
    }
    darAula() {
        console.log(`O professor ${this.getNome()} está dando aula`);
    }
}
export default Professor;
//# sourceMappingURL=Professor.js.map