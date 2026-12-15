
import './App.css';

import Agendamento from './components/Agendamento';



const WHATSAPP = '5599981716498';

const mensagem = encodeURIComponent(
  'Olá! Gostaria de agendar um atendimento na Cuidare Clinic.'
);

const whatsappLink = `https://wa.me/${WHATSAPP}?text=${mensagem}`;

function App() {
  return (
    <>
      {/* CABEÇALHO */}
      <header className="header">
        <a href="#topo" className="logo">
          <span>Cuidare</span>
          <span className="logo-star">✦</span>
          <span>Clinic</span>
        </a>

        <nav className="navigation">
          <a href="#topo">Início</a>
          <a href="#sobre">Sobre</a>
          <a href="#atendimentos">Especialidades</a>
          <a href="#contato">Contato</a>
        </nav>

        <a href="#agendar" className="header-button">
          Agendar consulta
        </a>
      </header>

      <main>
        {/* APRESENTAÇÃO */}
        <section className="hero" id="topo">
          <div className="hero-content">
            <span className="eyebrow">
              CUIDADO · SAÚDE · BEM-ESTAR
            </span>

            <h1>
              Cuidado completo para
              <br />
              você e sua <span>família.</span>
            </h1>

            <p className="hero-description">
              Saúde, acolhimento e atendimento especializado
              em diferentes áreas para cuidar de você em
              todas as fases da vida.
            </p>

            <div className="hero-info">
              <span>Cuidare Clinic</span>
              <span className="info-divider">|</span>
              <span>Clínica Multidisciplinar</span>
            </div>

            <div className="hero-actions">
              <a href="#agendar" className="primary-button">
                Agendar consulta <span>↗</span>
              </a>

              <a href="#sobre" className="secondary-button">
                Conheça a clínica
              </a>
            </div>
          </div>

          <div className="hero-decoration">
            <div className="decoration-circle">
              <span className="decoration-star">✦</span>
              <span className="decoration-text">
                CUIDADO E ACOLHIMENTO
              </span>
              <span className="decoration-center">C</span>
            </div>
          </div>
        </section>

        {/* SOBRE A CLÍNICA */}
        <section className="about section" id="sobre">
          <div className="section-heading">
            <span className="eyebrow">SOBRE A CLÍNICA</span>

            <h2>
              Cuidar de você é a nossa <span>missão.</span>
            </h2>
          </div>

          <div className="about-content">
            <div className="about-mark">C✦</div>

            <div className="about-text">
              <h3>Um espaço dedicado à sua saúde.</h3>

              <p>
                A Cuidare Clinic reúne diferentes áreas da
                saúde em um ambiente pensado para oferecer
                acolhimento, atenção e cuidado individualizado.
              </p>

              <p>
                Nosso objetivo é facilitar seu acesso a
                diferentes especialidades, proporcionando
                praticidade e cuidado para você e sua família.
              </p>
            </div>
          </div>
        </section>

        {/* ESPECIALIDADES */}
        <section
          className="services section"
          id="atendimentos"
        >
          <div className="section-heading">
            <span className="eyebrow">
              NOSSAS ESPECIALIDADES
            </span>

            <h2>
              Encontre o cuidado <span>que você precisa.</span>
            </h2>

            <p>
              Escolha uma especialidade e solicite seu agendamento.
            </p>
          </div>

          <div className="services-grid">
            {/* NUTRIÇÃO */}
            <article className="service-card">
              <span className="service-number">01</span>

              <div className="service-icon">✦</div>

              <h3>Nutrição</h3>

              <p>
                Orientação nutricional e acompanhamento
                para uma alimentação equilibrada.
              </p>

              <a href="#agendar">
                Agendar consulta ↗
              </a>
            </article>

            {/* PEDIATRIA */}
            <article className="service-card featured">
              <span className="service-number">02</span>

              <div className="service-icon">◇</div>

              <h3>Pediatria</h3>

              <p>
                Atenção à saúde, ao desenvolvimento
                e ao bem-estar infantil.
              </p>

              <a href="#agendar">
                Agendar consulta ↗
              </a>
            </article>

            {/* DERMATOLOGIA */}
            <article className="service-card">
              <span className="service-number">03</span>

              <div className="service-icon">✧</div>

              <h3>Dermatologia</h3>

              <p>
                Cuidados especializados com a saúde
                da pele, cabelos e unhas.
              </p>

              <a href="#agendar">
                Agendar consulta ↗
              </a>
            </article>

            {/* CLÍNICA GERAL */}
            <article className="service-card">
              <span className="service-number">04</span>

              <div className="service-icon">＋</div>

              <h3>Clínica Geral</h3>

              <p>
                Atendimento médico e avaliação
                geral da saúde.
              </p>

              <a href="#agendar">
                Agendar consulta ↗
              </a>
            </article>
          </div>
        </section>

        {/* AGENDAMENTO */}
        <Agendamento />

        {/* CONTATO */}
        <section className="contact section" id="contato">
          <div className="section-heading">
            <span className="eyebrow">FALE CONOSCO</span>

            <h2>
              Estamos esperando <span>por você.</span>
            </h2>
          </div>

          <div className="contact-grid">
            <div className="contact-item">
              <span>TELEFONE</span>

              <h3>(99) 98171-6498</h3>

              <a href={whatsappLink}>
                Conversar pelo WhatsApp ↗
              </a>
            </div>

            <div className="contact-item">
              <span>INSTAGRAM</span>

              <h3>@cuidare_clinic</h3>

              <a
                href="https://www.instagram.com/cuidare_clinic/"
                target="_blank"
                rel="noreferrer"
              >
                Acompanhar Instagram ↗
              </a>
            </div>

            <div className="contact-item">
              <span>ENDEREÇO</span>

              <h3>Cuidare Clinic</h3>

              <p>R. Coelho Neto, S/N - Centro</p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Cuidare+Clinic+R.+Coelho+Neto"
                target="_blank"
                rel="noreferrer"
              >
                Como chegar ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="footer">
        <a href="#topo" className="logo footer-logo">
          Cuidare<span className="logo-star">✦</span>Clinic
        </a>

        <p>
          Clínica Multidisciplinar · Saúde e Bem-estar
        </p>

        <span>
          © 2026 Cuidare Clinic. Todos os direitos reservados.
        </span>
      </footer>
    </>
  );
}

export default App;
