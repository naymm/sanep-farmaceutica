import { createFileRoute } from "@tanstack/react-router";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Beaker,
  FlaskConical,
  ShieldCheck,
  Cpu,
  Stethoscope,
  Truck,
  Factory,
  ClipboardCheck,
  Award,
  Users,
  Sparkles,
  HeartPulse,
  Microscope,
  Pill,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Linkedin,
  Instagram,
  Twitter,
  Menu,
  X,
  Building2,
  Leaf,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import aboutIndustry from "@/assets/about-industry.jpg";
import fabricaImg from "@/assets/fabrica.webp";
import logoDark from "@/assets/logo-dark.png";
import logoWhite from "@/assets/logo-white.png";
import akiesseLogo from "@/assets/empresas/akiesse.png";
import okavangoLogo from "@/assets/empresas/okavango.png";
import petrislabLogo from "@/assets/empresas/petrislab.png";
import pharmatecLogo from "@/assets/empresas/pharmatec.png";
import sanepNutricaoLogo from "@/assets/empresas/sanepnutricao.png";
import sanepVidaLogo from "@/assets/empresas/sanepvida.png";
import sqaLogo from "@/assets/empresas/sqa.png";
import socialImg from "@/assets/social-responsibility.jpg";
import sanepVideo from "@/assets/video/sanep.mp4";
import zambeziLogo from "@/assets/empresas/zambezi.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SANEP FARMACÊUTICA | Transformando Ciência em Saúde" },
      {
        name: "description",
        content:
          "A SANEP FARMACÊUTICA desenvolve, produz e distribui medicamentos com elevados padrões de qualidade, inovação e segurança em Angola.",
      },
      { property: "og:title", content: "SANEP FARMACÊUTICA | Transformando Ciência em Saúde" },
      {
        property: "og:description",
        content:
          "Indústria farmacêutica angolana do Grupo SANEP — excelência, tecnologia e responsabilidade ao serviço da vida.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "SANEP Farmacêutica",
          description:
            "Indústria farmacêutica angolana do Grupo SANEP. Desenvolve, produz e distribui medicamentos com elevados padrões de qualidade, inovação e segurança.",
          address: {
            "@type": "PostalAddress",
            addressCountry: "AO",
            addressLocality: "Luanda",
          },
        }),
      },
    ],
  }),
  component: Index,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toString());
  const [val, setVal] = useState("0");

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration: 2, ease: "easeOut" });
      const unsub = rounded.on("change", (v) => setVal(v));
      return () => {
        controls.stop();
        unsub();
      };
    }
  }, [inView, to, count, rounded]);

  return (
    <span ref={ref}>
      +{val}
      {suffix}
    </span>
  );
}

function MoleculeBackground() {
  return (
    <svg
      className="absolute inset-0 -z-10 h-full w-full opacity-[0.07]"
      viewBox="0 0 800 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="#0A5EA8" strokeWidth="1">
        <circle cx="120" cy="120" r="6" fill="#0A5EA8" />
        <circle cx="240" cy="80" r="6" fill="#00A99D" />
        <circle cx="320" cy="180" r="6" fill="#0A5EA8" />
        <circle cx="180" cy="220" r="6" fill="#00A99D" />
        <line x1="120" y1="120" x2="240" y2="80" />
        <line x1="240" y1="80" x2="320" y2="180" />
        <line x1="320" y1="180" x2="180" y2="220" />
        <line x1="180" y1="220" x2="120" y2="120" />

        <circle cx="600" cy="380" r="6" fill="#0A5EA8" />
        <circle cx="700" cy="340" r="6" fill="#00A99D" />
        <circle cx="680" cy="460" r="6" fill="#0A5EA8" />
        <circle cx="560" cy="480" r="6" fill="#00A99D" />
        <line x1="600" y1="380" x2="700" y2="340" />
        <line x1="700" y1="340" x2="680" y2="460" />
        <line x1="680" y1="460" x2="560" y2="480" />
        <line x1="560" y1="480" x2="600" y2="380" />
      </g>
    </svg>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = [
    { label: "Sobre", href: "#sobre" },
    { label: "Empresas", href: "#empresas" },
    { label: "Actuação", href: "#actuacao" },
    { label: "Processo", href: "#processo" },
    { label: "Contactos", href: "#contactos" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-white/95 shadow-sm backdrop-blur-sm"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#" className="flex items-center">
          <img
            src={scrolled ? logoDark : logoWhite}
            alt="SANEP Farmacêutica"
            className="h-9 w-auto sm:h-10"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "text-sm font-medium transition-colors",
                scrolled
                  ? "text-foreground/80 hover:text-primary"
                  : "text-white/85 hover:text-white",
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button size="sm" variant={scrolled ? "default" : "hero-secondary"} asChild>
            <a href="#contactos">Contactar</a>
          </Button>
        </div>

        <button
          className={cn(
            "md:hidden grid h-10 w-10 place-items-center rounded-lg border transition-colors",
            scrolled ? "border-border text-foreground" : "border-white/30 text-white",
          )}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-white">
          <div className="flex flex-col px-5 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-foreground/80"
              >
                {l.label}
              </a>
            ))}
            <Button className="mt-3" asChild>
              <a href="#contactos" onClick={() => setOpen(false)}>Contactar</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      <video
        className="absolute inset-0 -z-30 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={aboutIndustry}
      >
        <source src={sanepVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-20 bg-slate-950/58" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/72 via-slate-950/36 to-transparent" />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm font-medium tracking-[0.14em] text-white/68 uppercase"
        >
          Grupo SANEP · Angola
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Transformando Angola
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-5 max-w-xl text-base leading-relaxed text-white/78 sm:text-lg"
        >
          A <strong className="text-white">SANEP FARMACÊUTICA</strong> impulsiona inovação, produção e distribuição
          de soluções de saúde com qualidade, contribuindo para o desenvolvimento de Angola.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Button variant="hero" size="lg" asChild>
            <a href="#empresas">
              Conheça as empresas <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button variant="hero-secondary" size="lg" asChild>
            <a href="#contactos">Contactar</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const items = [
    { icon: Factory, label: "Produção Nacional" },
    { icon: Microscope, label: "Investigação" },
    { icon: ShieldCheck, label: "Qualidade" },
    { icon: Cpu, label: "Tecnologia" },
  ];
  return (
    <section id="sobre" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="h-full">
          <div className="relative h-full min-h-[280px] overflow-hidden rounded-3xl shadow-xl sm:min-h-[360px]">
            <img
              src={fabricaImg}
              alt="Fábrica SANEP Farmacêutica"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">Quem Somos</span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Uma indústria angolana<br />ao serviço da vida.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              A SANEP FARMACÊUTICA, parte integrante do <strong className="text-foreground">Grupo SANEP</strong>, reúne
              competências em investigação, produção, controlo de qualidade e distribuição. Trabalhamos para garantir
              o acesso a medicamentos seguros, eficazes e acessíveis, com o rigor das melhores referências
              internacionais e o compromisso com o desenvolvimento de Angola.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {items.map((it, i) => (
              <Reveal key={it.label} delay={i * 0.08}>
                <div className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <it.icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <span className="font-display font-semibold text-foreground">{it.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MissionVisionValues() {
  const pillars = [
    {
      title: "Visão",
      description:
        "Promover o investimento em pesquisa e desenvolvimento de moléculas para produtos e soluções inovadores que melhorem a saúde e bem-estar dos seres humanos, animais e plantas.",
      icon: Sparkles,
    },
    {
      title: "Missão",
      description:
        "Facilitar o acesso a produtos e serviços que promovam a melhoria da saúde e bem-estar, de forma rápida e ao menor custo social possível para as populações.",
      icon: HeartPulse,
    },
    {
      title: "Valores",
      description:
        "Qualidade, ética, inovação, responsabilidade social, compromisso com a vida e valorização das pessoas em cada etapa do nosso trabalho.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Os princípios que orientam e sustentam o nosso compromisso com a
              excelência, a inovação e o desenvolvimento de Angola.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <article className="group h-full rounded-3xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-lg shadow-primary/15">
                  <pillar.icon className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-foreground">{pillar.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base text-justify">
                  {pillar.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Companies() {
  const companies = [
    {
      name: "Sanep Vida",
      tag: "Saúde Humana",
      desc: "Unidade dedicada à produção de galénicos, adjuvantes, iodopovidonas e dermocosméticos para a saúde humana.",
      fullDesc:
        "A SANEP VIDA é uma unidade orientada para o mercado de saúde humana, especializada na produção de galénicos, adjuvantes, iodopovidonas e dermocosméticos. A sua atuação reforça a capacidade industrial local com soluções direcionadas à prevenção, cuidado e bem-estar.",
      logo: sanepVidaLogo,
    },
    {
      name: "Sanep Nutrição Animal",
      tag: "Nutrição Animal",
      desc: "Especializada na importação e distribuição de premix e multivitamínicos para o sector agropecuário.",
      fullDesc:
        "A SANEP NUTRIÇÃO ANIMAL é especializada na importação e distribuição de premix e multivitamínicos para o sector agropecuário. A empresa apoia a produtividade animal com soluções nutricionais direcionadas para reforço, crescimento e desempenho.",
      logo: sanepNutricaoLogo,
    },
    {
      name: "AkieseFarma",
      tag: "Logística Farmacêutica",
      desc: "Empresa focada em logística e distribuição farmacêutica, importação de insumos e exportação de medicamentos.",
      fullDesc:
        "A AKIESEFARMA atua em logística e distribuição farmacêutica, assegurando o fluxo eficiente de produtos ao longo da cadeia de abastecimento. A empresa também realiza importação de insumos medicamentosos e exportação de medicamentos fabricados por empresas locais auditadas e certificadas.",
      logo: akiesseLogo,
    },
    {
      name: "Okavango",
      tag: "Formas Orais",
      desc: "Especializada na produção de xaropes e comprimidos para diferentes necessidades terapêuticas.",
      fullDesc:
        "A OKAVANGO dedica-se à produção de xaropes e comprimidos, contribuindo para a disponibilização de medicamentos em formas farmacêuticas amplamente utilizadas. A sua oferta responde a diferentes necessidades terapêuticas com foco em qualidade, acessibilidade e escala de distribuição.",
      logo: okavangoLogo,
    },
    {
      name: "Petrislab",
      tag: "Pesquisa & Desenvolvimento",
      desc: "Centro de P&D vocacionado para novas formulações e desenvolvimento de biossimilares.",
      fullDesc:
        "A PETRISLAB concentra-se em Pesquisa e Desenvolvimento, com foco na criação de novas formulações e biossimilares. O seu trabalho fortalece a inovação farmacêutica do grupo e contribui para a expansão de soluções terapêuticas com elevado valor técnico e científico.",
      logo: petrislabLogo,
    },
    {
      name: "Zambezi",
      tag: "Injectáveis & Perfusão",
      desc: "Especializada em soros de perfusão e medicamentos injectáveis para suporte terapêutico e hospitalar.",
      fullDesc:
        "A ZAMBEZI é especializada na produção de soros de perfusão e medicamentos injectáveis, respondendo a exigências críticas do contexto clínico e hospitalar. A sua atividade reforça a disponibilidade de soluções essenciais para administração segura e eficaz em diferentes contextos assistenciais.",
      logo: zambeziLogo,
    },
    {
      name: "Sanep Quimicos de Angola",
      tag: "Insumos Farmacêuticos",
      desc: "Estrutura ligada ao suporte industrial e fornecimento de insumos para a cadeia farmacêutica nacional.",
      fullDesc:
        "A SANEP QUIMICOS DE ANGOLA integra a base de suporte industrial do grupo, contribuindo para o fornecimento e preparação de insumos relevantes para a atividade farmacêutica. A sua presença reforça a autonomia operacional e a integração da cadeia de valor local.",
      logo: sqaLogo,
    },
    {
      name: "Fibrex Pharmatec",
      tag: "Embalagens & Acessórios",
      desc: "Produz embalagens e acessórios esterilizados e assépticos para o sector farmacêutico.",
      fullDesc:
        "A FIBREX PHARMATECH é dedicada ao desenvolvimento de embalagens e acessórios esterilizados e assépticos para o sector farmacêutico. A empresa apoia a segurança, conservação e integridade dos produtos, cumprindo exigências técnicas fundamentais para a indústria.",
      logo: pharmatecLogo,
    },
  ];

  return (
    <section id="empresas" className="relative bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">As Nossas Empresas</span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Oito empresas. Um propósito comum.
            </h2>
            <p className="mt-5 text-muted-foreground">
            Conheça as empresas que integram esta divisão, cada uma com competências próprias e um compromisso comum com a qualidade.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 xl:gap-10 sm:grid-cols-2 xl:grid-cols-3">
          {companies.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06}>
              <article className="group relative flex h-full flex-col items-center overflow-hidden rounded-[2rem] border border-slate-200 bg-white px-8 py-10 text-center shadow-[0_10px_35px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
                <div className="absolute top-0 right-0 h-28 w-28 rounded-bl-full bg-gradient-to-br from-secondary/10 to-transparent opacity-80 transition-all duration-500 group-hover:scale-110" />
                <div className="relative flex min-h-24 items-center justify-center">
                  <img
                    src={c.logo}
                    alt={`Logo ${c.name}`}
                    loading="lazy"
                    className="max-h-16 w-auto object-contain sm:max-h-20"
                  />
                </div>
                <div className="relative mt-8 flex flex-1 flex-col items-center">
                  <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-secondary">{c.tag}</div>
                  <h3 hidden className="mt-3 font-display text-2xl font-bold text-foreground">{c.name}</h3>
                  <p className="mt-5 max-w-[26rem] text-lg leading-relaxed text-foreground/80">
                    {c.desc}
                  </p>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <button className="group/btn relative mt-10 inline-flex items-center gap-2 text-lg font-semibold text-primary transition-colors hover:text-primary/80">
                      Saber mais
                      <ArrowRight className="h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl rounded-3xl border-slate-200 p-0 overflow-hidden">
                    <div className="relative bg-white p-8 sm:p-10">
                      <div className="absolute top-0 right-0 h-32 w-32 rounded-bl-full bg-gradient-to-br from-secondary/10 to-transparent" />
                      <DialogHeader className="relative">
                        <div className="flex justify-center sm:justify-start">
                          <img
                            src={c.logo}
                            alt={`Logo ${c.name}`}
                            className="max-h-16 w-auto object-contain sm:max-h-20"
                          />
                        </div>
                        <div className="mt-6 text-[11px] font-bold uppercase tracking-[0.25em] text-secondary">
                          {c.tag}
                        </div>
                        <DialogTitle className="mt-3 font-display text-3xl text-foreground">
                          {c.name}
                        </DialogTitle>
                        <DialogDescription className="mt-4 text-base leading-relaxed text-foreground/75">
                          {c.fullDesc}
                        </DialogDescription>
                      </DialogHeader>
                    </div>
                  </DialogContent>
                </Dialog>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Areas() {
  const areas = [
    {
      icon: Beaker,
      title: "Soros de Perfusão e Injectáveis",
      desc: "Produção orientada para soluções de perfusão e medicamentos injectáveis de suporte clínico e hospitalar.",
    },
    {
      icon: Pill,
      title: "Xaropes e Comprimidos",
      desc: "Desenvolvimento e produção de formas farmacêuticas orais para diferentes necessidades terapêuticas.",
    },
    {
      icon: Microscope,
      title: "Pesquisa e Biossimilares",
      desc: "Investigação, desenvolvimento de novas formulações e avanço técnico em biossimilares.",
    },
    {
      icon: Truck,
      title: "Logística e Distribuição",
      desc: "Distribuição farmacêutica, importação de insumos e exportação de medicamentos certificados.",
    },
    {
      icon: Factory,
      title: "Embalagens Assépticas",
      desc: "Produção de embalagens e acessórios esterilizados para preservar segurança e integridade dos produtos.",
    },
    {
      icon: HeartPulse,
      title: "Saúde Humana e Dermocosméticos",
      desc: "Produção de galénicos, adjuvantes, iodopovidonas e dermocosméticos para o mercado de saúde humana.",
    },
    {
      icon: ClipboardCheck,
      title: "Nutrição Animal",
      desc: "Importação e distribuição de premix e multivitamínicos para reforço da produção agropecuária.",
    },
    {
      icon: Cpu,
      title: "Base Industrial e Insumos",
      desc: "Suporte à cadeia farmacêutica com integração industrial e fornecimento de insumos estratégicos.",
    },
  ];
  return (
    <section id="actuacao" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">Áreas de Actuação</span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Actuação alinhada com as empresas do grupo.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Da produção farmacêutica e investigação à logística, embalagens técnicas e nutrição animal,
              as nossas áreas de actuação refletem a especialização de cada empresa integrada no grupo.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <div className="group flex items-start gap-5 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-lg">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-secondary/10 text-secondary transition-all duration-300 group-hover:scale-110 group-hover:bg-secondary group-hover:text-secondary-foreground">
                  <a.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{a.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{a.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Differentials() {
  const items = [
    { icon: Award, title: "Produção Certificada", desc: "Standards internacionais em cada produto." },
    { icon: ShieldCheck, title: "Boas Práticas de Fabricação", desc: "GMP aplicado em todas as etapas." },
    { icon: Users, title: "Equipa Especializada", desc: "Investigadores e técnicos de excelência." },
    { icon: Cpu, title: "Tecnologia de Ponta", desc: "Linhas modernas e digitalizadas." },
    { icon: Sparkles, title: "Inovação Contínua", desc: "Investimento permanente em I&D." },
    { icon: HeartPulse, title: "Compromisso com a Saúde", desc: "Pessoas no centro de tudo." },
  ];
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-[#063e6f] py-24 text-primary-foreground sm:py-32">
      <div className="absolute inset-0 opacity-10">
        <MoleculeBackground />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">Nossos Diferenciais</span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              O que nos torna referência.
            </h2>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.05}>
              <div className="group rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-secondary/20 text-secondary transition-transform duration-300 group-hover:scale-110">
                  <it.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{it.title}</h3>
                <p className="mt-2 text-sm text-white/70">{it.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Numbers() {
  const stats = [
    { value: 6, label: "Empresas", icon: Building2 },
    { value: 100, label: "Produtos", icon: Pill },
    { value: 100, label: "Colaboradores", icon: Users },
    { value: 200, label: "Parceiros", icon: Award },
  ];
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="rounded-3xl border border-border bg-card p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 text-primary">
                  <s.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <div className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  <Counter to={s.value} />
                </div>
                <div className="mt-2 text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { icon: Microscope, label: "Investigação" },
    { icon: Beaker, label: "Desenvolvimento" },
    { icon: Factory, label: "Produção" },
    { icon: ClipboardCheck, label: "Controlo de Qualidade" },
    { icon: Truck, label: "Distribuição" },
  ];
  return (
    <section id="processo" className="bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">Processo</span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Da ciência ao paciente.
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent lg:block" />
          <div className="grid gap-8 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="flex flex-col items-center text-center">
                  <div className="relative grid h-14 w-14 place-items-center rounded-full border-2 border-primary/20 bg-background text-primary shadow-md transition-all duration-300 hover:scale-110 hover:border-primary">
                    <s.icon className="h-6 w-6" strokeWidth={1.5} />
                    <span className="absolute -bottom-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-secondary text-[11px] font-bold text-secondary-foreground shadow">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display font-semibold text-foreground">{s.label}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const certs = ["ISO 9001", "GMP", "Boas Práticas", "Qualidade EU"];
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">Certificações</span>
            <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl">
              Reconhecidos pelo rigor.
            </h2>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {certs.map((c, i) => (
            <Reveal key={c} delay={i * 0.05}>
              <div className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-6 py-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 text-primary">
                  <Award className="h-7 w-7" strokeWidth={1.4} />
                </div>
                <span className="font-display font-bold text-foreground">{c}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Social() {
  const items = [
    { icon: HeartPulse, label: "Saúde" },
    { icon: Users, label: "Comunidade" },
    { icon: Leaf, label: "Sustentabilidade" },
    { icon: GraduationCap, label: "Educação" },
  ];
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">Responsabilidade Social</span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Mais do que medicamentos.<br />Um compromisso com Angola.
            </h2>
            <p className="mt-6 text-muted-foreground">
              Investimos em programas de saúde pública, formação de profissionais, sustentabilidade ambiental e
              iniciativas de impacto nas comunidades onde estamos presentes.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {items.map((it, i) => (
              <Reveal key={it.label} delay={i * 0.06}>
                <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-1 hover:shadow-md">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary/10 text-secondary">
                    <it.icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <span className="font-medium text-foreground">{it.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <img
              src={socialImg}
              alt="Responsabilidade social SANEP"
              loading="lazy"
              width={1024}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contactos" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">Contactos</span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Vamos conversar.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Estamos disponíveis para parcerias, esclarecimentos e oportunidades. Fale connosco.
          </p>
        </Reveal>

        <div className="mt-10 space-y-5">
          {[
            { icon: MapPin, title: "Localização", text: "Vila Flor, Condomínio Frente da Caixa Cruz, Luanda Angola" },
            { icon: Phone, title: "Telefone", text: "+244 945 142 429" },
            { icon: Mail, title: "Email", text: "geral@sanep-farmaceutica.co.ao" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <c.icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.title}</div>
                  <div className="font-medium text-foreground">{c.text}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-6 overflow-hidden rounded-2xl border border-border">
            <iframe
              title="Mapa SANEP Farmacêutica"
              src="https://www.openstreetmap.org/export/embed.html?bbox=13.20%2C-8.85%2C13.30%2C-8.78&amp;layer=mapnik"
              className="h-64 w-full"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a1628] text-white/80">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="#" className="inline-flex">
              <img
                src={logoWhite}
                alt="SANEP Farmacêutica"
                className="h-10 w-auto sm:h-11"
              />
            </a>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Indústria farmacêutica angolana do Grupo SANEP. Transformando ciência em saúde.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Linkedin, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition-all hover:border-secondary hover:text-secondary"
                  aria-label="Social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol
            title="Empresas"
            href="#empresas"
            items={[
              "Sanep Vida",
              "Sanep Nutrição Animal",
              "AkieseFarma",
              "Okavango",
              "Petrislab",
              "Zambezi",
              "Sanep Quimicos de Angola",
              "Fibrex Pharmatec",
            ]}
          />
          <FooterCol
            title="Links"
            hrefs={["#sobre", "#empresas", "#actuacao", "#processo", "#contactos"]}
            items={["Sobre", "Empresas", "Actuação", "Processo", "Contactos"]}
          />

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">Newsletter</h4>
            <p className="mt-4 text-sm text-white/60">Receba as nossas novidades.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-5 flex gap-2">
              <input
                type="email"
                placeholder="O seu email"
                className="flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-secondary"
              />
              <button className="grid h-10 w-10 place-items-center rounded-full bg-secondary text-secondary-foreground transition-all hover:scale-105">
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/50">© {new Date().getFullYear()} SANEP Farmacêutica · Grupo SANEP. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-xs text-white/50">
            <a href="#" className="hover:text-white">Privacidade</a>
            <a href="#" className="hover:text-white">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
  href,
  hrefs,
}: {
  title: string;
  items: string[];
  href?: string;
  hrefs?: string[];
}) {
  return (
    <div>
      <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">{title}</h4>
      <ul className="mt-5 space-y-3 text-sm">
        {items.map((item, index) => {
          const itemHref = hrefs?.[index] ?? href;
          return (
            <li key={item}>
              {itemHref ? (
                <a href={itemHref} className="text-white/60 transition-colors hover:text-secondary">
                  {item}
                </a>
              ) : (
                <span className="text-white/60">{item}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Nav />
      <main>
        <Hero />
        <About />
        <MissionVisionValues />
        <Companies />
        <Areas />
        <Differentials />
        <Numbers />
        <Process />
        <Certifications />
        <Social />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
