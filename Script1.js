
const alunos = [
    { nome: 'Ana Clara', nota: 8 },
    { nome: 'Ana Lucia', nota: 5 },
    { nome: 'Ana Julia', nota: 9 },
    { nome: 'Anabelle', nota: 4 },
    { nome: 'Anatoli Karpov', nota: 6 }
];

function filtrarAprovados(lista) {
    return lista.filter(aluno => aluno.nota >= 6);
}

const aprovados = filtrarAprovados(alunos);
console.log(aprovados);