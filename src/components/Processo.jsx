
import "./Processo.css";

const etapas = [
  {
    numero: "01",
    titulo: "Conversa e briefing",
    descricao:
      "Conhecemos sua ideia, entendemos suas necessidades e identificamos os objetivos que você deseja alcançar.",
    icone: "◉",
  },
  {
    numero: "02",
    titulo: "Planejamento",
    descricao:
      "Definimos a melhor solução, organizamos as funcionalidades e estruturamos as etapas do projeto.",
    icone: "⌘",
  },
  {
    numero: "03",
    titulo: "Desenvolvimento",
    descricao:
      "Transformamos o planejamento em realidade, utilizando tecnologias adequadas e boas práticas de desenvolvimento.",
    icone: "</>",
  },
  {
    numero: "04",
    titulo: "Testes e aprovação",
    descricao:
      "Verificamos o funcionamento, ajustamos detalhes e apresentamos o resultado para sua avaliação.",
    icone: "✓",
  },
  {
    numero: "05",
    titulo: "Entrega e evolução",
    descricao:
      "Entregamos a solução e podemos continuar acompanhando melhorias, atualizações e novas necessidades.",
    icone: "↗",
  },
];

function Processo() {
  return (
    <section className="process-section" id="processo">
      <div className="process-container">

        <div className="process-heading">
          <span className="section-eyebrow">
            NOSSO PROCESSO
          </span>

          <h2>
            Da ideia à realidade.
            <span> Cada etapa importa.</span>
          </h2>

          <p>
            Trabalhamos com um processo organizado e transparente,
            acompanhando cada fase para transformar sua necessidade
            em uma solução digital.
          </p>
        </div>

        <div className="process-timeline">
          {etapas.map((etapa) => (
            <article
              className="process-step"
              key={etapa.numero}
            >
              <div className="process-step-marker">
                <span className="process-step-icon">
                  {etapa.icone}
                </span>
              </div>

              <div className="process-step-content">
                <span className="process-step-number">
                  ETAPA {etapa.numero}
                </span>

                <h3>{etapa.titulo}</h3>

                <p>{etapa.descricao}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="process-cta">
          <div>
            <span className="process-cta-label">
              SEU PROJETO COMEÇA AQUI
            </span>

            <h3>
              Tem uma ideia? Vamos tirar do papel.
            </h3>

            <p>
              Conte o que você precisa e vamos conversar
              sobre as possibilidades.
            </p>
          </div>

          <a href="#contato">
            Começar meu projeto
            <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Processo;
