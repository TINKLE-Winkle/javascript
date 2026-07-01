// Vetor com as URLs das imagens dos cães
let imagens = [
    "https://images.dog.ceo/breeds/labrador/n02099712_6079.jpg",
    "https://images.dog.ceo/breeds/husky/n02110185_5495.jpg",
    "https://images.dog.ceo/breeds/doberman/n02107142_18413.jpg",
    "https://images.dog.ceo/breeds/pitbull/dog-5437227_640.jpg",
    "https://images.dog.ceo/breeds/dingo/n02115641_2701.jpg"
];

// Índice da imagem atual
let indice = 0;

// Executa quando a página termina de carregar
window.onload = async function(){

    // Exibe a primeira imagem
    mostrarImagem();

    // Adiciona o evento ao checkbox de troca automática
    document.getElementById("auto")
            .addEventListener("change", iniciarAuto);
};

// Função responsável por mostrar a imagem atual
function mostrarImagem(){

    // Obtém a URL da imagem atual
    let url = imagens[indice];

    // Define a imagem exibida na página
    document.getElementById("imagem").src = url;

    // Exibe o contador (ex.: # 2/5)
    document.getElementById("contador").innerHTML =
        "# " + (indice + 1) + "/" + imagens.length;

    // Divide a URL em partes usando "/"
    let partes = url.split("/");

    // Obtém o nome da raça presente na URL
    let raca = partes[4]

        // Troca hífens por espaços
        .replaceAll("-", " ")

        // Coloca a primeira letra de cada palavra em maiúsculo
        .replace(/\b\w/g, letra => letra.toUpperCase());

    // Mostra a raça na página
    document.getElementById("raca").innerHTML = raca;

    // Atualiza o link para a imagem original
    document.getElementById("link").href = url;
}

// Função para avançar para a próxima imagem
function proxima(){

    // Incrementa o índice
    indice++;

    // Se passar da última imagem, volta para a primeira
    if(indice >= imagens.length){
        indice = 0;
    }

    // Atualiza a exibição
    mostrarImagem();
}

// Função para voltar para a imagem anterior
function anterior(){

    // Decrementa o índice
    indice--;

    // Se ficar menor que zero, vai para a última imagem
    if(indice < 0){
        indice = imagens.length - 1;
    }

    // Atualiza a exibição
    mostrarImagem();
}

// Variável que armazenará o temporizador do slideshow
let temporizador;

// Função que ativa/desativa a troca automática
function iniciarAuto(){

    // Verifica se o checkbox está marcado
    if(document.getElementById("auto").checked){

        // Troca de imagem a cada 2 segundos
        temporizador = setInterval(() => {
            proxima();
        }, 2000);

    }else{

        // Para a troca automática
        clearInterval(temporizador);
    }
}