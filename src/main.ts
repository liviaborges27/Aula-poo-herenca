import Aluno from "./Aluno.js"; 
import Professor from "./Professor.js"

let aluno: Aluno = new Aluno("Livia", 4239402980, "livia.matos@gmail.com", 4912000);
let professor: Professor = new Professor("Renato", 35536802905, "renato@email.com", 123455678);

console.log(`Nome: ${aluno.getNome()}, Cpf: ${aluno.getCpf()}, Email: ${aluno.getEmail()}, Matrícula: ${aluno.getMatricula()}`),

console.log(`Nome: ${professor.getNome()}, CPF: ${professor.getCpf()}, Email: ${professor.getEmail()} Número do funcionário: ${professor.getnumldFuncionario()}`)


aluno.apresentar();
aluno.estudar();
professor.apresentar();
professor.darAula();















