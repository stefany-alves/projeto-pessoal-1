// Código JavaScript: Regras das Figuras de Linguagem e Figuras de Pensamento

alert("Bem-vindo ao explicador de figuras de linguagem e pensamento!");

// Menu principal
const menu = `
Escolha uma figura para aprender:
1 - Metáfora
2 - Comparação (Símile)
3 - Personificação (Fig. de Linguagem)
4 - Hipérbole
5 - Ironia (Fig. de Pensamento)
6 - Antítese (Fig. de Pensamento)
7 - Metonímia (Fig. de Linguagem)
8 - Encerrar
`;

const escolha = parseInt(prompt(menu));

switch (escolha) {
    case 1:
        alert("Metáfora: Comparação implícita entre dois elementos, sem usar 'como'. Ex: 'Ele é uma fera nos estudos.'");
        break;
    case 2:
        alert("Comparação (Símile): Comparação explícita usando 'como', 'tal qual' ou 'assim como'. Ex: 'Ela é bela como uma flor.'");
        break;
    case 3:
        alert("Personificação: Atribui características humanas a seres inanimados ou animais. Ex: 'O vento sussurrou segredos na noite.'");
        break;
    case 4:
        alert("Hipérbole: Exagero intencional para enfatizar uma ideia. Ex: 'Estou morrendo de fome!'");
        break;
    case 5:
        alert("Ironia: Dizer o contrário do que se quer realmente expressar, geralmente de forma crítica ou humorística. Ex: 'Que ótimo! Mais trabalho para hoje…'");
        break;
    case 6:
        alert("Antítese: Aproximação de ideias opostas para criar contraste. Ex: 'O amor é fogo que arde sem se ver; é ferida que dói e não se sente.'");
        break;
    case 7:
        alert("Metonímia: Substituição de uma palavra por outra com que tenha relação de contiguidade. Ex: 'Vou ler Machado de Assis' (em vez de 'obras de Machado de Assis').");
        break;
    case 8:
        alert("Encerrando o explicador. Até mais!");
        break;
    default:
        alert("Opção inválida! Por favor, escolha um número entre 1 e 8.");
        break;
}