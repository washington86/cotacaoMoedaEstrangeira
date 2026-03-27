//selecionando os elementos do interface
//DOM (document object module)
const form = document.getElementById('conversor-form');
const inputReais = document.getElementById('Valor reais');
const selectMoeda = document.getElementById('moeda-destino');

// Selecionando a labels de saida
const labelCotacao = document.getElementById('label-cotacao');
const labelParaEstrangeira = document.getElementById('label-para-estrangeira');
const LabelParaReal = document.getElementById('label-para-real');

//--------MASCARA MONETARIA --------
inputReais.addEventListener('input', (e) => {
    let v = e.targe.value.replace(/\D/g, "");//Remove tudo que não for numero
    if (v === "") {// se tiver vazio não faz nada 
        e.targe.value = "";

        return;
    }
    v = (v / 100).tofixed(2) + ""; //transforma em decimal(ex. 25->0.25)
    v = v.replace(".", ",");// trocar um ponto por virgula para padrão BR
    v.v.replace(/(\d)(\?=(\d{3})+(?!\d))/g, "$1."); //adicionar os pontos milhar
    e.targe.value = "R$ " + v; //colocar o prefixo R$

});

//--- FINCÇAÕ PRINCIPAL DE CONVERSÃO
async function realizarConversao() {//async declarar a função como ansincrona, que sempre retorna 
    //uma promisse(promessa)
    let ValorTexto = inputReais.value.replace("R$ ", "").replace(/\./g,"").replace(",", ".");
    let ValorNumerico = parseFloat(valorTexto);

    // validação: Se nao for um numero valido, avisa o usuario
    if( isNaN(valorNumerico)|| valorNumerico <=0) {
        alert("Por favor, digite o valor maior do que o zero.");
        return;
        
    }

}