import { useState } from "react";
import {useState} from "public";
import{useState} from "app.css";

export default function App() {
  const [secao, setSecao] = useState("inicio");
  const [modalAberto, setModalAberto] = useState(false);
  const [animal, setAnimal] = useState({
    titulo: "",
    tipo: "",
    curiosidade: "",
  });

  function openModal(bicho) {
    switch (bicho) {
      case "cachorro":
        setAnimal({
          titulo: "CACHORRO",
          tipo: "doméstico",
          curiosidade:
            "Os padrões do focinho são únicos, como a impressão digital humana.",
        });
        break;

      case "gato":
        setAnimal({
          titulo: "GATO",
          tipo: "doméstico",
          curiosidade:
            "Os gatos passam cerca de 12 a 16 horas por dia dormindo.",
        });
        break;

      case "coelho":
        setAnimal({
          titulo: "COELHO",
          tipo: "terrestre",
          curiosidade:
            "Os dentes dos coelhos nunca param de crescer durante toda a vida.",
        });
        break;

      case "peixe":
        setAnimal({
          titulo: "PEIXE",
          tipo: "aquático",
          curiosidade:
            "Alguns peixes conseguem dormir com os olhos abertos.",
        });
        break;

      default:
        setAnimal({
          titulo: "ANIMAL",
          tipo: "",
          curiosidade: "",
        });
    }

    setModalAberto(true);
  }

  function comprar(produto) {
    alert(`Você escolheu comprar: ${produto}`);
  }

  function agendar(servico) {
    alert(`Você escolheu agendar: ${servico}`);
  }

  function validarFormulario(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;

    if (!nome) {
      alert("Digite seu nome!");
      return;
    }

    if (!email.includes("@")) {
      alert("E-mail inválido!");
      return;
    }

    if (telefone.length < 10) {
      alert("Telefone inválido!");
      return;
    }

    alert("Formulário enviado com sucesso!");
  }

  return (
    <div>
      <div className="sidebar">
        <a onClick={() => setSecao("inicio")}>Início</a>
        <a onClick={() => setSecao("produtos")}>Produtos</a>
        <a onClick={() => setSecao("servicos")}>Serviços</a>
        <a onClick={() => setSecao("contato")}>Contato</a>
      </div>

      <div className="conteudo">
        {secao === "inicio" && (
          <>
            <h1>OLHA OS ANIMAIS</h1>

            <div className="cards">
              <div className="card">
                img/cachorro.jpg
                <button onClick={() => openModal("cachorro")}>
                  Saiba mais
                </button>
              </div>

              <div className="card">
                img/gato.jpg
                <button onClick={() => openModal("gato")}>
                  Saiba mais
                </button>
              </div>

              <div className="card">
                img/coelho.jpg
                <button onClick={() => openModal("coelho")}>
                  Saiba mais
                </button>
              </div>

              <div className="card">
                img/peixe.jpg
                <button onClick={() => openModal("peixe")}>
                  Saiba mais
                </button>
              </div>
            </div>
          </>
        )}

        {secao === "produtos" && (
          <>
            <h1>Produtos</h1>

            <div className="cards">
              <div className="card">
                <h3>Ração Premium</h3>
                <button onClick={() => comprar("Ração Premium")}>
                  Comprar
                </button>
              </div>

              <div className="card">
                <h3>Bola para Pets</h3>
                <button onClick={() => comprar("Bola para Pets")}>
                  Comprar
                </button>
              </div>
            </div>
          </>
        )}

        {secao === "servicos" && (
          <>
            <h1>Serviços</h1>

            <div className="cards">
              <div className="card">
                <h3>Banho e Tosa</h3>
                <button onClick={() => agendar("Banho e Tosa")}>
                  Agendar
                </button>
              </div>

              <div className="card">
                <h3>Consulta Veterinária</h3>
                <button
                  onClick={() => agendar("Consulta Veterinária")}
                >
                  Agendar
                </button>
              </div>

              <div className="card">
                <h3>Hospedagem</h3>
                <button onClick={() => agendar("Hospedagem")}>
                  Agendar
                </button>
              </div>

              <div className="card">
                <h3>Limpeza de Aquário</h3>
                <button onClick={() => agendar("Limpeza de Aquário")}>
                  Agendar
                </button>
              </div>
            </div>
          </>
        )}

        {secao === "contato" && (
          <>
            <h1>Contato</h1>

            <form onSubmit={validarFormulario}>
              <input
                type="text"
                id="nome"
                placeholder="Nome"
              />

              <input
                type="email"
                id="email"
                placeholder="E-mail"
              />

              <input
                type="tel"
                id="telefone"
                placeholder="Telefone"
              />

              <button type="submit">
                Enviar
              </button>
            </form>
          </>
        )}
      </div>

      {modalAberto && (
        <div className="modal">
          <span
            className="fechar"
            onClick={() => setModalAberto(false)}
          >
            X
          </span>

          <h2>{animal.titulo}</h2>
          <p>{animal.tipo}</p>
          <p>{animal.curiosidade}</p>
        </div>
      )}
    </div>
  );
}