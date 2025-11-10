let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas:  [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5]
  }
];

function calcularMediaNotas(atletas) {
  return atletas.map(atleta => {
    const notas = atleta.notas.slice().sort((a, b) => a - b);
    if (notas.length <= 2) {
      let soma = 0;
      notas.forEach(nota => soma += nota);
      const media = soma / notas.length;
      return { nome: atleta.nome, notas: atleta.notas, media };
    }
    const notasValidas = notas.slice(1, -1);
    let somaFiltrada = 0;
    notasValidas.forEach(nota => somaFiltrada += nota);
    const media = somaFiltrada / notasValidas.length;
    return { nome: atleta.nome, notas: atleta.notas, media};
  });
}

const resultados = calcularMediaNotas(atletas);
console.log(resultados);