function calcular(){

    // Obtém as três notas digitadas pelo usuário e converte para número
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let n3 = Number(document.getElementById("n3").value);

    // Calcula a média aritmética das três notas
    let media = (n1 + n2 + n3) / 3;

    // Variável que armazenará o conceito final
    let conceito;

    // Remove o destaque de todas as linhas da tabela
    document.getElementById("linhaA").className = "";
    document.getElementById("linhaB").className = "";
    document.getElementById("linhaC").className = "";
    document.getElementById("linhaD").className = "";

    // Verifica em qual faixa de média o aluno se enquadra
    if(media >= 9){

        // Define conceito A
        conceito = "A";

        // Destaca a linha correspondente ao conceito A
        document.getElementById("linhaA").className = "destacado";
    }
    else if(media >= 7.5){

        // Define conceito B
        conceito = "B";

        // Destaca a linha correspondente ao conceito B
        document.getElementById("linhaB").className = "destacado";
    }
    else if(media >= 6){

        // Define conceito C
        conceito = "C";

        // Destaca a linha correspondente ao conceito C
        document.getElementById("linhaC").className = "destacado";
    }
    else{

        // Define conceito D
        conceito = "D";

        // Destaca a linha correspondente ao conceito D
        document.getElementById("linhaD").className = "destacado";
    }

    // Exibe a média com duas casas decimais
    document.getElementById("media").innerHTML =
        media.toFixed(2);

    // Exibe o conceito obtido
    document.getElementById("conceito").innerHTML =
        conceito;
}

// Executa a função de cálculo
calcular();