import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Clock3,
  Mail,
  Sparkles,
  X,
} from "lucide-react";
import "../landing.css";

function SignupForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      setError("Digite um e-mail válido para continuar.");
      setSuccess(false);
      return;
    }
    setError("");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalized }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.statusMessage || "Não foi possível concluir o cadastro.");
      setEmail(normalized);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível concluir o cadastro. Tente novamente.");
      setSuccess(false);
    }
  }

  return (
    <div className={compact ? "signup-wrap signup-wrap-compact" : "signup-wrap"}>
      {success ? (
        <div className="success-note" role="status">
          <span className="success-icon"><Check size={18} /></span>
          <div>
            <strong>Obrigado pelo interesse!</strong>
            <p>Enviaremos novidades do MyTime para {email}.</p>
          </div>
        </div>
      ) : (
        <form className="signup-form" onSubmit={submit} noValidate>
          <div className="email-field">
            <Mail size={19} />
            <input
              type="email"
              value={email}
              onChange={(event) => { setEmail(event.target.value); setError(""); }}
              placeholder="Seu melhor e-mail"
              aria-label="Seu e-mail"
            />
          </div>
          <button type="submit">
            Receber novidades <ArrowRight size={17} />
          </button>
        </form>
      )}
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}

const Index = () => (
  <main>
    <section className="hero" id="inicio">
      <nav className="nav container" aria-label="Navegação principal">
        <a className="brand" href="#inicio"><span className="brand-mark"><Clock3 size={21} /></span>MyTime</a>
        <a className="nav-link" href="#como-ajuda">Como o MyTime ajuda</a>
        <a className="nav-cta" href="#novidades">Conheça o MyTime <ArrowRight size={15} /></a>
      </nav>
      <div className="hero-grid container">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14} /> Mais clareza. Mais leveza. Mais tempo.</div>
          <h1>Faça seu dia render mais, sem viver <em>correndo.</em></h1>
          <p className="hero-sub">
            MyTime ajuda você a enxergar para onde seu tempo vai, planejar uma rotina possível e perceber gargalos antes que eles virem atraso.
          </p>
          <div id="novidades"><SignupForm /></div>
          <p className="platform-note">Uma rotina mais leve começa com uma visão mais clara do seu tempo.</p>
        </div>
        <div className="hero-visual" aria-label="Prévia do MyTime no navegador">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="float-label label-top"><span className="live-dot" /> Seu tempo em perspectiva</div>
          <div className="phone phone-back"><img src="/mytime-tarefas.jpeg" alt="Visão de tarefas e linha do tempo no MyTime" /></div>
          <div className="phone phone-front"><img src="/mytime-home.jpeg" alt="Visão de calendário e planejamento no MyTime" /></div>
          <div className="float-label label-bottom"><Clock3 size={17} /> No navegador, onde estiver</div>
        </div>
      </div>
      <div className="hero-bottom container"><span>MAIS CLAREZA</span><div /><span>MENOS SOBRECARGA</span></div>
    </section>

    <section className="benefits section" id="como-ajuda">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">PARA UMA ROTINA QUE CABE NA VIDA REAL</span>
          <h2>Um dia pode render por <em>dois.</em></h2>
          <p>Não porque você precisa fazer tudo — mas porque, com perspectiva, consegue escolher melhor o que merece seu tempo.</p>
        </div>
        <div className="perks-grid benefit-grid">
          <article className="perk-card"><div className="perk-icon"><Clock3 size={22} /></div><span className="perk-number">01</span><h3>Descubra para onde vai seu tempo</h3><p>Veja suas atividades no contexto do dia e entenda o que ocupa mais espaço na rotina.</p></article>
          <article className="perk-card"><div className="perk-icon"><Sparkles size={22} /></div><span className="perk-number">02</span><h3>Antecipe atrasos e gargalos</h3><p>Perceba quando o plano está apertado antes que a correria e os imprevistos se acumulem.</p></article>
          <article className="perk-card"><div className="perk-icon"><Check size={22} /></div><span className="perk-number">03</span><h3>Planeje com mais leveza</h3><p>Organize prioridades de um jeito flexível, sem transformar cada tarefa pendente em culpa.</p></article>
          <article className="perk-card"><div className="perk-icon"><ArrowRight size={22} /></div><span className="perk-number">04</span><h3>Conduza o que vem pela frente</h3><p>Use uma visão do futuro para ajustar o caminho, em vez de só reagir ao que já aconteceu.</p></article>
        </div>
      </div>
    </section>

    <section className="contrast section">
      <div className="container">
        <div className="contrast-intro">
          <span className="section-kicker">MENOS REAÇÃO, MAIS INTENÇÃO</span>
          <h2>O tempo deixa de escapar<br />e vira algo que você pode <em>conduzir.</em></h2>
        </div>
        <div className="compare-grid">
          <article className="compare-card problem">
            <p className="compare-label"><span className="compare-symbol"><X size={16} /></span>QUANDO FALTA VISIBILIDADE</p>
            <ul>
              <li><X />Descobrir tarde demais que o dia não comportava tudo.</li>
              <li><X />Sentir que está sempre ocupado, sem saber com o quê.</li>
              <li><X />Reorganizar a rotina só depois que o atraso chegou.</li>
            </ul>
          </article>
          <article className="compare-card solution">
            <p className="compare-label"><span className="compare-symbol"><Check size={16} /></span>COM MYTIME</p>
            <ul>
              <li><Check /><span><strong>Enxergue seu ritmo:</strong> entenda como as atividades se distribuem ao longo do tempo.</span></li>
              <li><Check /><span><strong>Veja o que vem:</strong> identifique sobrecargas e possíveis atrasos com antecedência.</span></li>
              <li><Check /><span><strong>Ajuste sem peso:</strong> reorganize prioridades e siga com mais tranquilidade.</span></li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section className="showcase section">
      <div className="container showcase-layout">
        <div className="showcase-copy">
          <span className="section-kicker">SEU TEMPO, COM MAIS PERSPECTIVA</span>
          <h2>Não é fazer mais. É saber o que fazer com o seu tempo.</h2>
          <p>MyTime transforma tarefas e compromissos em uma visão clara da sua rotina. Assim, fica mais fácil decidir, adaptar e abrir espaço para o que importa.</p>
          <div className="showcase-feature"><span>1</span><div><strong>Entenda seu presente</strong><p>Veja atividades, prioridades e compromissos reunidos.</p></div></div>
          <div className="showcase-feature"><span>2</span><div><strong>Prepare o futuro</strong><p>Perceba conflitos e ajuste os planos antes da correria.</p></div></div>
          <div className="showcase-feature"><span>3</span><div><strong>Acesse pela web</strong><p>Use o MyTime no navegador do computador ou do celular.</p></div></div>
          <a className="text-link" href="#novidades">Quero acompanhar o MyTime <ArrowRight size={16} /></a>
        </div>
        <div className="showcase-phones">
          <figure className="showcase-phone home-shot"><img src="/mytime-home.jpeg" alt="Calendário e planejamento do MyTime" /><figcaption><span>01</span> Visão do seu dia</figcaption></figure>
          <figure className="showcase-phone task-shot"><img src="/mytime-tarefas.jpeg" alt="Tarefas organizadas na linha do tempo" /><figcaption><span>02</span> Tarefas em perspectiva</figcaption></figure>
          <div className="showcase-stamp"><Clock3 size={20} />Rotina mais leve</div>
        </div>
      </div>
    </section>

    <section className="final-cta section">
      <div className="cta-decoration decor-left">✳</div><div className="cta-decoration decor-right">✳</div>
      <div className="container cta-content">
        <span className="section-kicker">RECUPERE A SENSAÇÃO DE TER TEMPO</span>
        <h2>Mais clareza para hoje.<br />Mais leveza para o que vem.</h2>
        <p>Deixe seu e-mail para receber novidades sobre o MyTime e descubra um jeito mais consciente de organizar a rotina.</p>
        <SignupForm compact />
      </div>
    </section>
    <footer className="footer container">
      <a className="brand" href="#inicio"><span className="brand-mark"><Clock3 size={20} /></span>MyTime</a>
      <p>Seu tempo merece mais gentileza.</p>
      <span>© 2026 MyTime</span>
    </footer>
  </main>
);

export default Index;
