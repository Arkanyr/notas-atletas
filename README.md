# notas-atletas
Projeto de certificação 1 - Pontuação dos atletas

Projeto Certificador 1 - Notas dos Atletas

   Projeto desenvolvido como parte da formação em Lógica de Programação do curso DEVSATART, com o objetivo de criar uma aplicação em JavaScript capaz de calcular a média válida de atletas em uma competição de ginástica artística.

Descrição do Projeto

   Na competição, os atletas recebem cinco notas de jurados (de 1 a 10). O sistema processa essas notas seguindo uma regra específica: a maior e a menor nota são descartadas, e a média é calculada com base nas três notas restantes.

   O projeto utiliza objetos para estruturar os dados dos atletas e métodos de matrizes para manipular as notas de forma eficiente.

Tecnologias Utilizadas

•	JavaScript (ES6+): Linguagem principal utilizada para a lógica.
•	https://playcode.io: Ambiente de execução para visualização dos resultados.

Funcionalidades e Métodos

O código implementa as seguintes etapas de lógica:

•	Ordenação: Utiliza o método .sort() para organizar as notas de forma crescente.
•	Filtro de Notas: Utiliza o método .slice(1, 4) para extrair as notas do meio, removendo os extremos (maior e menor).
•	Cálculo da Soma: Utiliza o método .forEach() para percorrer as notas válidas e somá-las.
•	Cálculo da Média: Realiza a divisão da soma total pela quantidade de notas computadas (3).
