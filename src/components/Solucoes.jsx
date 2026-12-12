
import "./Solucoes.css";

const solucoes = [
  {
    numero: "01",
    icone: "</>",
    titulo: "Sites profissionais",
    descricao:
      "Sites modernos, responsivos e estratégicos para apresentar sua empresa, fortalecer sua marca e conquistar clientes.",
    tags: ["Institucionais", "Landing Pages", "Corporativos"],
  },
  {
    numero: "02",
    icone: "▦",
    titulo: "Lojas virtuais",
    descricao:
      "E-commerces completos para vender produtos pela internet, apresentar seu catálogo e expandir seu negócio.",
    tags: ["E-commerce", "Catálogo", "Vendas online"],
  },
  {
    numero: "03",
    icone: "⌘",
    titulo: "Sistemas personalizados",
    descricao:
      "Sistemas desenvolvidos de acordo com as necessidades da sua empresa para organizar tarefas e simplificar processos.",
    tags: ["Painéis", "Gestão", "Sistemas web"],
  },
  {
    numero: "04",
    icone: "▣",
    titulo: "Aplicativos e PWAs",
    descricao:
      "Experiências digitais acessíveis pelo celular, com funcionalidades modernas e soluções adaptadas ao seu público.",
    tags: ["Aplicativos", "PWAs", "Mobile"],
  },
  {
    numero: "05",
    icone: "✳",
    titulo: "Automações e IA",
    descricao:
      "Automatização de tarefas, atendimento inteligente e integração de inteligência artificial para otimizar operações.",
    tags: ["n8n", "Agentes de IA", "Automação"],
  },
  {
    numero: "06",
    icone: "⌘",
    titulo: "Integrações digitais",
    descricao:
      "Conectamos plataformas, serviços e ferramentas para facilitar a comunicação entre sistemas e centralizar informações.",
    tags: ["APIs", "Integrações", "Conectividade"],
  },
];

function Solucoes() {
  return (
    <section className="solutions-section" id="solucoes">
      <div className="solutions-container">

        <div className="solutions-heading">
          <span className="section-eyebrow">
            O QUE FAZEMOS
          </span>

          <h2>
            Tecnologia para transformar
            <span> possibilidades em resultados.</span>
          </h2>

          <p>
            Desenvolvemos soluções digitais sob medida,
            combinando criatividade, tecnologia e estratégia
            para atender às necessidades de cada projeto.
          </p>
        </div>

        <div className="solutions-grid">
          {solucoes.map((solucao) => (
            <article
              className="solution-card"
              key={solucao.numero}
            >
              <div className="solution-card-top">
                <div className="solution-icon">
                  {solucao.icone}
                </div>

                <span className="solution-number">
                  {solucao.numero}
                </span>
              </div>

              <h3>{solucao.titulo}</h3>

              <p>{solucao.descricao}</p>

              <div className="solution-tags">
                {solucao.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <a
                href="#contato"
                className="solution-link"
              >
                Conhecer solução
                <span>↗</span>
              </a>
            </article>
          ))}
        </div>

        <div className="solutions-footer">
          <p>
            Tem uma ideia diferente? Podemos desenvolver
            uma solução especialmente para você.
          </p>

          <a href="#contato">
            Vamos conversar <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Solucoes;
