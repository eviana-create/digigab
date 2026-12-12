
import { useState } from "react";
import "./Contato.css";

function Contato() {
  const [formulario, setFormulario] = useState({
    nome: "",
    whatsapp: "",
    email: "",
    servico: "",
    mensagem: "",
  });

  function atualizarCampo(event) {
    const { name, value } = event.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function enviarWhatsApp(event) {
    event.preventDefault();

    const texto = `
Olá! Gostaria de solicitar um orçamento com a DIGIGAB.

Nome: ${formulario.nome}
WhatsApp: ${formulario.whatsapp}
E-mail: ${formulario.email}
Serviço desejado: ${formulario.servico}

Descrição do projeto:
${formulario.mensagem}
    `;

    const numero = "5511950968892";
    const link = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="contato section" id="contato">
      <div className="contato-container">
        <div className="contato-heading">
          <span className="contato-tag">VAMOS CONVERSAR?</span>

          <h2>
            Sua ideia merece sair <span>do papel.</span>
          </h2>

          <p>
            Conte um pouco sobre seu projeto. Vamos entender sua necessidade
            e encontrar a melhor solução digital para você.
          </p>
        </div>

        <div className="contato-content">
          <div className="contato-info">
            <h3>Vamos construir algo juntos?</h3>

            <p>
              Seja para criar um site, desenvolver um sistema, automatizar
              processos ou tirar uma ideia do papel, estamos prontos para
              conversar.
            </p>

            <div className="contato-info-item">
              <span className="contato-info-icon">◉</span>
              <div>
                <strong>WhatsApp</strong>
                <p>(11) 95096-8892</p>
              </div>
            </div>

            <div className="contato-info-item">
              <span className="contato-info-icon">✦</span>
              <div>
                <strong>Atendimento</strong>
                <p>Converse conosco sobre seu projeto.</p>
              </div>
            </div>

            <div className="contato-info-item">
              <span className="contato-info-icon">⌘</span>
              <div>
                <strong>Soluções digitais</strong>
                <p>Tecnologia pensada para suas necessidades.</p>
              </div>
            </div>
          </div>

          <form className="contato-form" onSubmit={enviarWhatsApp}>
            <h3>Solicite seu orçamento</h3>

            <div className="contato-form-grid">
              <div className="contato-field">
                <label htmlFor="nome">Nome completo *</label>
                <input
                  id="nome"
                  type="text"
                  name="nome"
                  placeholder="Seu nome"
                  value={formulario.nome}
                  onChange={atualizarCampo}
                  required
                />
              </div>

              <div className="contato-field">
                <label htmlFor="whatsapp">Seu WhatsApp *</label>
                <input
                  id="whatsapp"
                  type="tel"
                  name="whatsapp"
                  placeholder="(11) 99999-9999"
                  value={formulario.whatsapp}
                  onChange={atualizarCampo}
                  required
                />
              </div>

              <div className="contato-field contato-field-full">
                <label htmlFor="email">E-mail</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="seuemail@exemplo.com"
                  value={formulario.email}
                  onChange={atualizarCampo}
                />
              </div>

              <div className="contato-field contato-field-full">
                <label htmlFor="servico">Qual solução você procura? *</label>
                <select
                  id="servico"
                  name="servico"
                  value={formulario.servico}
                  onChange={atualizarCampo}
                  required
                >
                  <option value="">Selecione uma opção</option>
                  <option value="Site institucional">Site institucional</option>
                  <option value="Loja virtual">Loja virtual / E-commerce</option>
                  <option value="Sistema personalizado">Sistema personalizado</option>
                  <option value="Aplicativo ou PWA">Aplicativo ou PWA</option>
                  <option value="Automação e inteligência artificial">
                    Automação e inteligência artificial
                  </option>
                  <option value="Integrações digitais">Integrações digitais</option>
                  <option value="Outro serviço">Outro serviço</option>
                </select>
              </div>

              <div className="contato-field contato-field-full">
                <label htmlFor="mensagem">Conte sobre sua ideia *</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows="5"
                  placeholder="Descreva o que você precisa ou gostaria de desenvolver..."
                  value={formulario.mensagem}
                  onChange={atualizarCampo}
                  required
                />
              </div>
            </div>

            <button type="submit" className="contato-submit">
              Enviar solicitação pelo WhatsApp
              <span>→</span>
            </button>

            <small>
              Ao enviar, você será direcionado ao WhatsApp para concluir o
              envio da mensagem.
            </small>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contato;
