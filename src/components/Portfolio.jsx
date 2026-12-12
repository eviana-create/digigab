
import "./Portfolio.css";

const projetos = [
  {
    numero: "01",
    nome: "Diva Vitoria Fashion",
    categoria: "E-commerce",
    descricao:
      "Loja virtual de moda com catálogo de produtos, seleção de tamanhos e cores, carrinho de compras e checkout integrado ao Firebase.",
    tecnologias: ["React", "Vite", "Firebase", "Cloudinary"],
    status: "Em desenvolvimento",
    classe: "desenvolvimento",
  },
  {
    numero: "02",
    nome: "Vila Moraes",
    categoria: "Site institucional e comunitário",
    descricao:
      "Plataforma digital para valorizar a história da comunidade, divulgar avisos, reuniões, projetos sociais e iniciativas dos moradores.",
    tecnologias: ["React", "Vite", "CSS", "Vercel"],
    status: "Publicado e em evolução",
    classe: "publicado",
  },
  {
    numero: "03",
    nome: "UM Variedades",
    categoria: "PWA / Ofertas",
    descricao:
      "Projeto de aplicação para divulgação de ofertas e produtos, com estrutura de vitrine digital e área administrativa planejada.",
    tecnologias: ["React", "Vite", "PWA"],
    status: "Em desenvolvimento",
    classe: "desenvolvimento",
  },
  {
    numero: "04",
    nome: "DIGIGAB",
    categoria: "Site institucional",
    descricao:
      "Nossa própria presença digital, criada para apresentar serviços, demonstrar soluções e aproximar a tecnologia de pessoas e empresas.",
    tecnologias: ["React", "Vite", "CSS"],
    status: "Em construção",
    classe: "desenvolvimento",
  },
];

function Portfolio() {
  return (
    <section className="portfolio section" id="portfolio">
      <div className="portfolio-container">
        <div className="portfolio-heading">
          <span className="portfolio-tag">NOSSOS PROJETOS</span>

          <h2>
            Ideias que ganham <span>vida digital.</span>
          </h2>

          <p>
            Conheça alguns projetos e experiências práticas que representam
            nossa dedicação em transformar necessidades em soluções digitais.
          </p>
        </div>

        <div className="portfolio-grid">
          {projetos.map((projeto) => (
            <article className="portfolio-card" key={projeto.numero}>
              <div className="portfolio-card-top">
                <span className="portfolio-number">{projeto.numero}</span>
                <span className="portfolio-category">{projeto.categoria}</span>
              </div>

              <div className="portfolio-card-content">
                <h3>{projeto.nome}</h3>
                <p>{projeto.descricao}</p>

                <div className="portfolio-technologies">
                  {projeto.tecnologias.map((tecnologia) => (
                    <span key={tecnologia}>{tecnologia}</span>
                  ))}
                </div>
              </div>

              <div className="portfolio-card-footer">
                <span className={`portfolio-status ${projeto.classe}`}>
                  {projeto.status}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="portfolio-cta">
          <h3>Seu projeto pode ser o próximo.</h3>
          <p>
            Tem uma ideia ou precisa de uma solução digital? Vamos conversar.
          </p>
          <a href="#contato" className="portfolio-button">
            Quero tirar minha ideia do papel
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
