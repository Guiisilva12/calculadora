// referencia para o campo da tela (display)

const tela = document.getElementById("tela");


//adiciona um numero ou operador na tela
function adicionarValor(valor){
    tela.value += valor
}

// limpar toda a tela

function limparTela(){
    tela.value = ""
}

// vai apagar o ultimo caractere

function apagarUltimo(){
    tela.value = tela.value.slice(0,-1)
}

function calcularResultado(){
    //tentar executar codigo
    try {
        tela.value = eval(tela.value)

    } catch(erro){
        tela.value = "errou, bobão KKKK"
    }
}

document.addEventListener("keydown", function(evento){
    const tecla = evento.key;

    if("0123456789+.*/.".includes(tecla)){
        adicionarValor(tecla)
    }
    if(tecla === "Enter" || tecla === "="){
        calcularResultado();
    }
    if(tecla === "Escape"){
    limparTela()
    }
    if(tecla === "Backspace"){
        apagarUltimo()
    }
})