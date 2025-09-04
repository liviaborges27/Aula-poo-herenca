class Pessoa {
    //atributos
    nome;
    cpf;
    email;
    constructor(_nome, _cpf, _email) {
        this.nome = _nome;
        this.cpf = _cpf;
        this.email = _email;
    }
    getNome() {
        return this.nome;
    }
    setNome(_nome) {
        this.nome = _nome;
    }
    getCpf() {
        return this.cpf;
    }
    setCpf(_cpf) {
        this.cpf = _cpf;
    }
    getEmail() {
        return this.email;
    }
    setEmail(_email) {
        this.email = _email;
    }
    apresentar() {
        console.log(`Olá, meu nome é ${this.nome} !`);
    }
}
export default Pessoa;
//# sourceMappingURL=Pessoa.js.map