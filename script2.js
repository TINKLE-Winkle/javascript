function calcular(){

    // Lê os valores digitados nos campos e converte para número
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let n3 = Number(document.getElementById("n3").value);

    // Calcula a média das três notas
    let media = (n1 + n2 + n3) / 3;

    // Variável que armazenará o conceito final
    let conceito;

    // Define o conceito de acordo com a média
    if(media >= 9)
        conceito = "A";      // Média entre 9 e 10
    else if(media >= 7.5)
        conceito = "B";      // Média entre 7,5 e 8,99
    else if(media >= 6)
        conceito = "C";      // Média entre 6 e 7,49
    else
        conceito = "D";      // Média abaixo de 6

    // Exibe a média com 2 casas decimais
    document.getElementById("media").innerHTML =
        media.toFixed(2);

    // Exibe o conceito correspondente
    document.getElementById("conceito").innerHTML =
        conceito;
}

// Chama a função para realizar o cálculo
calcular();