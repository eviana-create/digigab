
import "./Footer.css";

function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#inicio" className="footer-logo">
              DIGI<span>GAB</span>
              <small>TECNOLOGIA E SOLUÇÕES DIGITAIS</small>
            </a>

            <p>
              Tecnologia que transforma ideias em soluções.
              Desenvolvemos soluções digitais modernas para pessoas
              e empresas que desejam crescer e inovar.
            </p>
          </div>

          <div className="footer-column">
            <h3>Navegação</h3>
            <a href="#inicio">Início</a>
            <a href="#solucoes">Soluções</a>
            <a href="#diferenciais">Diferenciais</a>
            <a href="#processo">Como trabalhamos</a>
            <a href="#portfolio">Portfólio</a>
            <a href="#contato">Contato</a>
          </div>

          <div className="footer-column">
            <h3>Nossos serviços</h3>
            <a href="#solucoes">Sites profissionais</a>
            <a href="#solucoes">Lojas virtuais</a>
            <a href="#solucoes">Sistemas personalizados</a>
            <a href="#solucoes">Aplicativos e PWAs</a>
            <a href="#solucoes">Automações e IA</a>
            <a href="#solucoes">Integrações digitais</a>
          </div>

          <div className="footer-column footer-contact">
            <h3>Fale conosco</h3>

            <a
              href="https://wa.me/5511950968892"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp: (11) 95096-8892
            </a>

            <a href="mailto:emerson.viana.eviana@gmail.com">
              E-mail: emerson.viana.eviana@gmail.com
            </a>

            <a href="#contato">Solicitar orçamento</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {anoAtual} DIGIGAB. Todos os direitos reservados.
          </p>

          <p className="footer-signature">
            Desenvolvido com tecnologia e propósito.
          </p>

          <a href="#inicio" className="footer-top-button" aria-label="Voltar ao topo">
            ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
