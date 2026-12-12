
import Header from "./components/Header";
import Hero from "./components/Hero";
import Solucoes from "./components/Solucoes";
import Diferenciais from "./components/Diferenciais";
import Processo from "./components/Processo";
import Portfolio from "./components/Portfolio";
import Contato from "./components/Contato";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Solucoes />
        <Diferenciais />
        <Processo />
        <Portfolio />
        <Contato />
      </main>

      <Footer />
    </>
  );
}

export default App;
