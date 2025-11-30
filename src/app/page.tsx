"use client";

import {
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useLanguage } from "@/components/language-context";
import { LanguageSwitcher } from "@/components/language-switcher";

const navTargets = [
  { id: "home", key: "home" },
  { id: "solutions", key: "solutions" },
  { id: "industries", key: "industries" },
  { id: "success", key: "success" },
  { id: "contact", key: "contact" },
] as const;

type NavItemKey = (typeof navTargets)[number]["key"];

export default function Home() {
  const { translation: t } = useLanguage();

  const navItems = useMemo(
    () =>
      navTargets.map((item) => ({
        id: item.id,
        label: t.navigation[item.key as NavItemKey],
      })),
    [t.navigation],
  );

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.18),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(59,130,246,0.18),transparent_45%),radial-gradient(circle_at_50%_120%,rgba(96,165,250,0.18),transparent_45%)]" />
      <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur-md dark:border-slate-800/60 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-blue-600 to-blue-700 text-lg font-semibold text-white shadow-lg shadow-sky-500/40">
              OI
            </div>
            <div>
              <p className="text-base font-semibold tracking-tight">
                Oceanic Industries
              </p>
              <p className="text-sm text-slate-500">
                {t.hero.badge}
              </p>
            </div>
          </div>
          <nav className="hidden gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-full px-4 py-2 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-900/60 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="relative z-10 mx-auto flex max-w-6xl flex-col gap-24 px-6 py-16 md:py-20">
        <HeroSection />
        <HighlightsSection />
        <SolutionsSection />
        <IndustriesSection />
        <ShowcaseSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}

function HeroSection() {
  const { translation: t } = useLanguage();

  return (
    <section id="home" className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col gap-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-sm text-sky-700 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/70 dark:text-sky-300">
          <span className="inline-block h-2 w-2 rounded-full bg-sky-500" />
          {t.hero.badge}
        </span>
        <h1 className="text-3xl font-semibold leading-snug tracking-tight text-slate-900 md:text-5xl md:leading-tight dark:text-white">
          {t.hero.title}
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {t.hero.subtitle}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/40 transition hover:from-sky-600 hover:to-blue-700"
          >
            {t.hero.primaryCta}
          </a>
          <a
            href="#solutions"
            className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-600 dark:text-slate-200"
          >
            {t.hero.secondaryCta}
          </a>
        </div>
        <dl className="grid gap-4 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur-lg md:grid-cols-3 dark:border-slate-800 dark:bg-slate-900/60">
          {t.hero.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-sm text-slate-500 dark:text-slate-400">
                {stat.label}
              </dt>
              <dd className="text-2xl font-semibold text-slate-900 dark:text-white">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-sky-500/20 dark:border-slate-800 dark:bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 via-transparent to-blue-600/30" />
        <div className="relative h-full min-h-[320px] p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
              Digital Twin
            </p>
            <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-slate-900">
              Live
            </span>
          </div>
          <div className="mt-6 space-y-6 text-sm text-slate-600 dark:text-slate-300">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Production Line
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                94% efficiency
              </p>
            </div>
            <div className="grid gap-4 rounded-2xl border border-slate-200/70 bg-white/60 p-4 backdrop-blur dark:border-slate-700/60 dark:bg-slate-800/40">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-300">
                <span>Throughput</span>
                <span>+18%</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-300">
                <span>Downtime</span>
                <span>−12%</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-300">
                <span>Quality score</span>
                <span>99.4%</span>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Control Tower
              </p>
              <div className="h-24 rounded-2xl bg-gradient-to-b from-blue-500/30 via-sky-500/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HighlightsSection() {
  const { translation: t } = useLanguage();

  return (
    <section className="section-grid rounded-[2.5rem] border border-slate-200 bg-white/70 p-10 shadow-xl backdrop-blur-2xl dark:border-slate-800 dark:bg-slate-900/60">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="heading-gradient text-2xl font-semibold md:text-3xl">
          {t.highlights.title}
        </h2>
      </div>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {t.highlights.cards.map((card) => (
          <article
            key={card.title}
            className="glass-panel flex flex-col gap-4 rounded-3xl p-6 text-start shadow-sm"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              {card.title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {card.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function SolutionsSection() {
  const { translation: t } = useLanguage();

  return (
    <section
      id="solutions"
      className="rounded-[2.5rem] border border-slate-200 bg-white/80 p-10 shadow-2xl shadow-sky-500/10 backdrop-blur dark:border-slate-800 dark:bg-slate-900/60"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">
          {t.solutions.title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {t.solutions.subtitle}
        </p>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {t.solutions.categories.map((category) => (
          <article
            key={category.name}
            className="flex flex-col gap-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-sky-500/10 dark:border-slate-800/60 dark:bg-slate-900"
          >
            <header className="space-y-2">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                {category.name}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {category.description}
              </p>
            </header>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {category.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 rounded-2xl bg-slate-100/70 px-3 py-2 dark:bg-slate-800/70"
                >
                  <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function IndustriesSection() {
  const { translation: t } = useLanguage();

  return (
    <section
      id="industries"
      className="grid gap-10 rounded-[2.5rem] border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-white p-10 shadow-xl shadow-sky-500/10 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950"
    >
      <div className="grid gap-4 text-center">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">
          {t.industries.title}
        </h2>
        <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {t.industries.subtitle}
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {t.industries.sectors.map((sector) => (
          <article
            key={sector.name}
            className="glass-panel flex flex-col gap-3 rounded-3xl p-6 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              {sector.name}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {sector.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ShowcaseSection() {
  const { translation: t } = useLanguage();

  return (
    <section
      id="success"
      className="rounded-[2.5rem] border border-slate-200 bg-white/85 p-10 shadow-2xl backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">
          {t.showcase.title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {t.showcase.subtitle}
        </p>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {t.showcase.projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-sky-500/10 dark:border-slate-800/70 dark:bg-slate-900"
          >
            <header>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-sky-600 dark:text-sky-400">
                {project.result}
              </p>
            </header>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.impact}
            </p>
            <p className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-medium text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
              {project.metrics}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  const { translation: t } = useLanguage();

  return (
    <section
      id="contact"
      className="grid gap-10 rounded-[2.5rem] border border-slate-200 bg-white/80 p-10 shadow-2xl shadow-sky-500/10 backdrop-blur md:grid-cols-[1.1fr_0.9fr] dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div className="flex flex-col gap-6">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">
          {t.contact.title}
        </h2>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {t.contact.subtitle}
        </p>
        <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
          {t.contact.offices.map((office) => (
            <li key={office.city} className="rounded-2xl bg-slate-100/70 p-4 dark:bg-slate-800/60">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {office.city}
              </p>
              <p>{office.address}</p>
              <p>{office.phone}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="glass-panel rounded-3xl p-6 shadow-lg">
        <ContactForm />
      </div>
    </section>
  );
}

function ContactForm() {
  const { translation: t, language } = useLanguage();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState<string>("");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!formState.name || !formState.email || !formState.message) {
      setError(t.contact.form.fieldError);
      return;
    }

    try {
      setStatus("loading");
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formState, language }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setFormState({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });
    } catch (submitError) {
      console.error(submitError);
      setStatus("error");
      setError(t.contact.form.error);
    } finally {
      setTimeout(() => {
        setStatus("idle");
      }, 6000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <FormField
          label={t.contact.form.name}
          name="name"
          value={formState.name}
          onChange={handleChange}
          required
        />
        <FormField
          label={t.contact.form.email}
          name="email"
          type="email"
          value={formState.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <FormField
          label={t.contact.form.phone}
          name="phone"
          value={formState.phone}
          onChange={handleChange}
        />
        <FormField
          label={t.contact.form.company}
          name="company"
          value={formState.company}
          onChange={handleChange}
        />
      </div>
      <FormField
        label={t.contact.form.message}
        name="message"
        value={formState.message}
        onChange={handleChange}
        multiline
        required
      />
      {error ? (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      ) : null}
      {status === "success" ? (
        <p className="text-sm text-emerald-600 dark:text-emerald-400">
          {t.contact.form.success}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/40 transition hover:from-sky-600 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? `${t.contact.form.submit}...` : t.contact.form.submit}
      </button>
    </form>
  );
}

type FormFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  required?: boolean;
  multiline?: boolean;
  type?: string;
};

function FormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  required,
  multiline,
}: FormFieldProps) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
      <span>{label}</span>
      {multiline ? (
        <textarea
          name={name}
          required={required}
          value={value}
          onChange={onChange}
          rows={4}
          className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:focus:border-sky-500 dark:focus:ring-sky-800/40"
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          value={value}
          onChange={onChange}
          className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:focus:border-sky-500 dark:focus:ring-sky-800/40"
        />
      )}
    </label>
  );
}

function SiteFooter() {
  const { translation: t } = useLanguage();

  return (
    <footer className="relative z-10 mt-24 border-t border-slate-200 bg-white/80 py-8 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t.footer.rights}
        </p>
        <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
          {t.footer.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-slate-900 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
