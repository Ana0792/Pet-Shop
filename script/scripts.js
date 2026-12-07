function mostrarSecao(secao) {

    document.getElementById("inicio").style.display = "none";
    document.getElementById("produtos").style.display = "none";
    document.getElementById("servicos").style.display = "none";
    document.getElementById("contato").style.display = "none";

    document.getElementById(secao).style.display = "block";
}
function openModal(bicho) {

    var txt1 = document.getElementById("txt1");
    var txt2 = document.getElementById("txt2");
    var txt3 = document.getElementById("txt3");

switch (bicho) {
    case "cachorro":
      txt1.innerHTML  = "CACHORRO";
      txt2.innerHTML  = "doméstico";
      txt3.innerHTML  = "Curiosidade: Os padrões do focinho são únicos, como a impressão digital humana";
      break;
         
    case "gato":
      txt1.innerHTML  = "GATO";
      txt2.innerHTML  = "doméstico";
      txt3.innerHTML  = "Curiosidade: Os gatos passam cerca de 12 a 16 horas por dia dormindo, podendo chegar a até 20 horas quando filhotes ou idosos";
      break;

    case "coelho":
      txt1.innerHTML  = "COELHO";
      txt2.innerHTML  = "terrestre";
      txt3.innerHTML  = "Curiosidade: Os dentes dos coelhos nunca param de crescer durante toda a vida. Por isso, eles precisam roer alimentos e objetos apropriados para desgastá-los.";
      break;

    case "peixe":
      txt1.innerHTML  = "PEIXE";
      txt2.innerHTML  = "aquático";
      txt3.innerHTML  = "Curiosidade: Alguns peixes conseguem dormir com os olhos abertos, pois eles não têm pálpebras para fechá-los.";
      break;

  default:
      txt1.innerHTML  = "ISSO É UM ANIMAL";    
      txt2.innerHTML  = "ELE FAZ ALGO";
      txt3.innerHTML  = " ... ";
  }
  document.getElementById("knowMore").style.display = "block";
}
function closeModal() {
    document.getElementById("knowMore").style.display = "none";
}

function comprar(produto){
    alert("Você escolheu comprar: " + produto);
}

function agendar(servico){
    alert("Você escolheu agendar: " + servico);
}

function validarFormulario() {

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;


    if (nome.trim() === "") {
        alert("Digite seu nome!");
        return false;
    }

    if (email.trim() === "") {
        alert("Digite seu e-mail!");
        return false;
    }

    if (!email.includes("@")) {
        alert("E-mail inválido!");
        return false;
    }

    if (telefone.trim() === "") {
        alert("Digite seu telefone!");
        return false;
    }

    if (telefone.length < 10) {
        alert("Telefone inválido!");
        return false;
    }

    alert("Formulário enviado com sucesso!");
    return false;
}