import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock3,
  Gift,
  Mail,
  Menu,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";

const perks = [
  {
    icon: BadgeCheck,
    title: "Badge Fundador Vitalício",
    text: "Reconhecimento no app para sempre.",
  },
  {
    icon: Gift,
    title: "50% de desconto no plano pago",
    text: "Uma vantagem exclusiva para Membros Fundadores.",
  },
  {
    icon: Smartphone,
    title: "Acesso prioritário ao app",
    text: "Seja o primeiro a instalar o MyTime no seu celular.",
  },
  {
    icon: Check,
    title: "Voto no roadmap",
    text: "Ajude a escolher quais recursos saem primeiro.",
  },
];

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
    <div
      className={compact ? "signup-wrap signup-wrap-compact" : "signup-wrap"}
    >
      {success ? (
        <div className="success-note" role="status">
          <span className="success-icon">
            <Check size={18} />
          </span>
          <div>
            <strong>Você está na lista!</strong>
            <p>Enviaremos as novidades do MyTime para {email}.</p>
          </div>
        </div>
      ) : (
        <form className="signup-form" onSubmit={submit} noValidate>
          <div className="email-field">
            <Mail size={19} />
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="Digite seu melhor e-mail..."
              aria-label="Seu e-mail"
            />
          </div>
          <button type="submit">
            Garantir meu acesso <span>+ recompensas</span>
            <ArrowRight size={17} />
          </button>
        </form>
      )}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <p className="privacy">
        <span>🔒</span> 100% gratuito. Sem spam. Cancele quando quiser.
      </p>
    </div>
  );
}

const Index = () => (
  <main>
    <section className="hero" id="inicio">
      <div className="hero-grid container">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={14} /> Beta fechado · apenas 50 vagas
          </div>
          <h1>
            Sua rotina não precisa ser uma <em>prisão.</em>
          </h1>
          <p className="hero-sub">
            Gerencie seu tempo com a flexibilidade que a vida real exige. O
            MyTime adapta seu dia aos imprevistos.
          </p>
          <div id="cadastro">
            <SignupForm />
          </div>
          <div className="social-proof">
            <div className="avatars">
              <span>A</span>
              <span>M</span>
              <span>J</span>
              <span>+</span>
            </div>
            <p>
              Junte-se a quem está escolhendo <strong>mais leveza</strong> no
              dia a dia.
            </p>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="float-label label-top">
            <span className="live-dot" /> Seu dia, no seu ritmo
          </div>
          <div className="phone phone-back">
            <img
              src="/mytime-tarefas.jpeg"
              alt="Tela de tarefas e linha do tempo do MyTime"
            />
          </div>
          <div className="phone phone-front">
            <img
              src="/mytime-home.jpeg"
              alt="Tela inicial e calendário do MyTime"
            />
          </div>
          <div className="float-label label-bottom">
            <Clock3 size={17} /> Planeje com flexibilidade
          </div>
        </div>
      </div>
      <div className="hero-bottom container">
        <span>MENOS CULPA, MAIS VIDA</span>
        <div />
        <span>SEU TEMPO É SEU</span>
      </div>
    </section>

    <section className="benefits section" id="beneficios">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">UM COMEÇO ESPECIAL</span>
          <h2>
            Por que se cadastrar <em>hoje?</em>
          </h2>
          <p>
            Quem entra agora garante o selo de Membro Fundador e recompensas no
            lançamento.
          </p>
        </div>
        <div className="perks-grid">
          {perks.map(({ icon: Icon, title, text }, i) => (
            <article className="perk-card" key={title}>
              <div className="perk-icon">
                <Icon size={22} />
              </div>
              <span className="perk-number">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="contrast section">
      <div className="container">
        <div className="contrast-intro">
          <span className="section-kicker">
            UM JEITO MAIS GENTIL DE PLANEJAR
          </span>
          <h2>
            Planejar deveria <em>ajudar,</em>
            <br /> não pesar.
          </h2>
        </div>
        <div className="compare-grid">
          <article className="compare-card problem">
            <p className="compare-label">
              <span className="compare-symbol">
                <X size={16} />
              </span>{" "}
              O QUE MUITA GENTE VIVE
            </p>
            <ul>
              <li>
                <X />
                Colocar tarefas demais e desistir de metade no fim do dia.
              </li>
              <li>
                <X />
                Sentir culpa ao ver tarefas pendentes no calendário.
              </li>
              <li>
                <X />
                Passar mais tempo organizando do que fazendo.
              </li>
            </ul>
          </article>
          <article className="compare-card solution">
            <p className="compare-label">
              <span className="compare-symbol">
                <Check size={16} />
              </span>{" "}
              A SOLUÇÃO MYTIME
            </p>
            <ul>
              <li>
                <Check />
                <span>
                  <strong>Linha do tempo inteligente:</strong> saiba quando seu
                  dia realmente vai terminar.
                </span>
              </li>
              <li>
                <Check />
                <span>
                  <strong>Transferir sem culpa:</strong> mova o tempo excedente
                  com um clique.
                </span>
              </li>
              <li>
                <Check />
                <span>
                  <strong>Junte tarefas com 1 arraste:</strong> una atividades
                  correlatas num instante.
                </span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section className="final-cta section">
      <div className="cta-decoration decor-left">✳</div>
      <div className="cta-decoration decor-right">✳</div>
      <div className="container cta-content">
        <span className="section-kicker">SEU PRÓXIMO CAPÍTULO COMEÇA AQUI</span>
        <h2>
          Não deixe a correria
          <br /> decidir por você.
        </h2>
        <p>
          Badge vitalício, vantagens de fundador e um jeito mais leve de viver
          sua rotina.
        </p>
        <SignupForm compact />
        <span className="spots">
          <span className="live-dot" /> Vagas limitadas para a primeira rodada
          beta
        </span>
      </div>
    </section>
    <footer className="footer container">
      <a className="brand" href="#inicio">
        <span className="brand-mark">
          <Clock3 size={20} />
        </span>
        MyTime
      </a>
      <p>Seu tempo merece mais gentileza.</p>
      <span>© 2026 MyTime</span>
    </footer>
  </main>
);

export default Index;
