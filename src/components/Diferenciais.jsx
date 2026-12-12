
import "./Diferenciais.css";

const diferenciais = [
  {
    numero: "01",
    icone: "✦",
    titulo: "Soluções sob medida",
    descricao:
      "Cada projeto é pensado de acordo com a realidade, os objetivos e as necessidades de cada cliente.",
  },
  {
    numero: "02",
    icone: "◈",
    titulo: "Tecnologia e inovação",
    descricao:
      "Utilizamos tecnologias modernas para desenvolver soluções eficientes, funcionais e preparadas para evoluir.",
  },
  {
    numero: "03",
    icone: "◎",
    titulo: "Foco em resultados",
    descricao:
      "Nosso objetivo é transformar necessidades em ferramentas que simplificam processos e ajudam negócios a crescer.",
  },
  {
    numero: "04",
    icone: "⌘",
    titulo: "Atendimento próximo",
    descricao:
      "Valorizamos a comunicação clara, entendemos suas ideias e acompanhamos cada etapa do desenvolvimento.",
  },
  {
    numero: "05",
    icone: "↗",
    titulo: "Evolução contínua",
    descricao:
      "Criamos soluções pensando no futuro, permitindo melhorias, novas funcionalidades e crescimento.",
  },
  {
    numero: "06",
    icone: "◇",
    titulo: "Compromisso com qualidade",
    descricao:
      "Buscamos entregar projetos organizados, responsivos, funcionais e alinhados ao que foi planejado.",
  },
];

function Diferenciais() {
  return (
    <section className="differentials-section" id="diferenciais">
      <div className="differentials-container">

        <div className="differentials-heading">
          <span className="section-eyebrow">
            POR QUE ESCOLHER A DIGIGAB?
          </span>

          <h2>
            Mais que tecnologia.
            <span> Soluções que fazem a diferença.</span>
          </h2>

          <p>
            Acreditamos que cada ideia merece atenção,
            planejamento e uma solução desenvolvida
            para gerar valor de verdade.
          </p>
        </div>

        <div className="differentials-grid">
          {diferenciais.map((item) => (
            <article
              className="differential-card"
              key={item.numero}
            >
              <div className="differential-top">
                <span className="differential-icon">
                  {item.icone}
                </span>

                <span className="differential-number">
                  {item.numero}
                </span>
              </div>

              <h3>{item.titulo}</h3>

              <p>{item.descricao}</p>

              <div className="differential-line"></div>
            </article>
          ))}
        </div>

        <div className="differentials-message">
          <span className="message-symbol">✦</span>

          <p>
            Sua ideia é o ponto de partida.
            <strong> Nossa tecnologia ajuda a torná-la realidade.</strong>
          </p>
        </div>

      </div>
    </section>
  );
}

export default Diferenciais;
