import Pessoa from "./Pessoa.js";
class Aluno extends Pessoa {
    matricula;
    constructor(_nome, _cpf, _email, _matricula) {
        super(_nome, _cpf, _email); //chama o construtor da classse base(PESSOA)
        this.matricula = _matricula;
    }
    getMatricula() {
        return this.matricula;
    }
    setMatricula(_matricula) {
        this.matricula = _matricula;
    }
    estudar() {
        console.log(`O aluno ${this.getNome()} está estudando`);
    }
}
export default Aluno;
//# sourceMappingURL=Aluno.js.map