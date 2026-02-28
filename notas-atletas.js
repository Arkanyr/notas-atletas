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
 }];

function calcularMedias(objAtletas) {
    // 1. Percorre cada objeto da matriz de atletas
    for (let i = 0; i < objAtletas.length; i++) {
        let nomeAtleta = objAtletas[i].nome;
        let notasAtleta = objAtletas[i].notas;

        // 2. Ordena as notas em ordem crescente
        // O sort() sem função de comparação pode ordenar 10 antes de 2, 
        // por isso usamos (a, b) => a - b
        let notasOrdenadas = notasAtleta.sort((a, b) => a - b);

        // 3. Elimina a menor (índice 0) e a maior (último índice)
        // O slice(1, 4) pega os itens dos índices 1, 2 e 3
        let notasComputadas = notasOrdenadas.slice(1, 4);

        // 4. Calcula a soma das notas restantes utilizando forEach
        let soma = 0;
        notasComputadas.forEach(function(nota) {
            soma += nota;
        });

        // 5. Calcula a média válida
        let mediaValida = soma / notasComputadas.length;

        // 6. Apresenta os resultados no console
        console.log(`Atleta: ${nomeAtleta}`);
        console.log(`Notas Obtidas: ${notasAtleta}`);
        console.log(`Média Válida: ${mediaValida}`);
        console.log(""); // Linha em branco para separar os atletas
    }
}

// Executa a função
calcularMedias(atletas);