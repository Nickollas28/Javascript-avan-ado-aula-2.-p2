const alunos = [
  {
    nome: "João",
    idade: 22,
    peso: 70,
    altura: 1.75
  },
  {
    nome: "Maria",
    idade: 28,
    peso: 85,
    altura: 1.65
  },
  {
    nome: "Carlos",
    idade: 35,
    peso: 95,
    altura: 1.70
  }
];

// arrow function para calcular IMC
const calcularIMC = (peso, altura) => peso / (altura * altura);

// arrow function para classificar IMC
const classificarIMC = imc => {
  if (imc < 18.5) return "Abaixo do peso";
  if (imc <= 24.9) return "Peso normal";
  if (imc <= 29.9) return "Sobrepeso";
  return "Obesidade";
};

const listaAlunos = document.getElementById("listaAlunos");

alunos.forEach(aluno => {
  const imc = calcularIMC(aluno.peso, aluno.altura);
  const classificacao = classificarIMC(imc);

  const div = document.createElement("div");

  div.innerHTML = `
    <p><strong>${aluno.nome}</strong></p>
    <p>Idade: ${aluno.idade}</p>
    <p>Peso: ${aluno.peso} kg</p>
    <p>Altura: ${aluno.altura} m</p>
    <p>IMC: ${imc.toFixed(2)}</p>
    <p>Classificação: ${classificacao}</p>
    <hr>
  `;

  listaAlunos.appendChild(div);
});
