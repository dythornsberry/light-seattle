import React from 'react';
import { Check, Phone, MessageSquare, Star } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { Link } from 'react-router-dom';
import { photos, included, steps, faqs, reviews, installDetails, cities, serviceAreas, REVIEWS_URL, PHONE_DISPLAY, PHONE_TEL } from '@/data/site';

export const Section = ({ id, title, intro, children, alt = false }) => (
  <section id={id} className={`scroll-mt-16 py-16 md:py-20 ${alt ? 'bg-background-alt' : ''}`}>
    <div className="max-w-6xl mx-auto px-4">
      {title && <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-3">{title}</h2>}
      {intro && <p className="text-foreground/75 max-w-2xl mb-8">{intro}</p>}
      {!intro && title && <div className="mb-8" />}
      {children}
    </div>
  </section>
);

export const Hero = ({ title, sub }) => (
  <section className="relative isolate overflow-hidden">
    <img
      src="/images/work/hero.webp"
      alt="Home lit with warm white C9 roofline lights and a wreath"
      className="absolute inset-0 -z-10 h-full w-full object-cover"
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
    <div className="max-w-6xl mx-auto px-4 py-24 md:py-36">
      <h1 className="max-w-2xl text-4xl md:text-5xl font-semibold leading-tight text-white">{title}</h1>
      <p className="mt-5 max-w-xl text-lg text-white/85">{sub}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#quote" className="inline-flex items-center rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:brightness-110">
          Get a free quote
        </a>
        <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 rounded-md border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">
          <Phone className="w-4 h-4" /> {PHONE_DISPLAY}
        </a>
      </div>
      <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline">
        <span className="text-amber-400" aria-hidden="true">★★★★★</span> 5.0 on Google · 12 reviews
      </a>
      <p className="mt-2 text-sm text-white/75">Licensed, bonded and insured. Same day quotes by text. Next-day installs available.</p>
    </div>
  </section>
);

export const Included = () => (
  <ul className="grid gap-4 md:grid-cols-3">
    {included.map((item) => (
      <li key={item.title} className="flex gap-3 rounded-lg border border-border p-5">
        <Check className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
        <div>
          <h3 className="font-semibold text-foreground">{item.title}</h3>
          <p className="mt-1 text-foreground/75">{item.body}</p>
        </div>
      </li>
    ))}
  </ul>
);

export const PhotoGrid = ({ items = photos }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
    {items.map((p) => (
      <a key={p.src} href={p.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg bg-background-alt">
        <img
          src={p.src}
          alt={p.alt}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
        />
      </a>
    ))}
  </div>
);

export const Steps = () => (
  <ol className="grid gap-6 md:grid-cols-3">
    {steps.map((s, i) => (
      <li key={s.title} className="rounded-lg border border-border p-6">
        <span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold mb-4">
          {i + 1}
        </span>
        <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
        <p className="text-foreground/75">{s.body}</p>
      </li>
    ))}
  </ol>
);

export const Faq = () => (
  <div className="divide-y divide-border rounded-lg border border-border max-w-3xl">
    {faqs.map((f) => (
      <details key={f.q} className="group p-5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground">
          {f.q}
          <span className="text-primary text-xl leading-none transition-transform group-open:rotate-45">+</span>
        </summary>
        <p className="mt-3 text-foreground/75">{f.a}</p>
      </details>
    ))}
  </div>
);

export const QuoteSection = ({ title = 'Get a free quote' }) => (
  <Section id="quote" title={title} intro={`We hang the lights, keep them working all season and take them down when it's over. Installs start at $800. Fill out the form, or call or text ${PHONE_DISPLAY}, 7am to 7pm every day.`}>
    <div className="max-w-2xl rounded-xl border border-border bg-background p-6 md:p-8">
      <ContactForm />
    </div>
  </Section>
);

export const Reviews = ({ items = reviews }) => (
  <>
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((r) => (
        <li key={r.name} className="flex flex-col gap-3 rounded-lg border border-border p-5">
          <div className="flex gap-0.5 text-primary" aria-label="5 out of 5 stars">
            {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
          </div>
          <p className="text-foreground/85 flex-1">{r.text}</p>
          <p className="text-sm font-semibold text-foreground">{r.name} <span className="font-normal text-foreground/60">on Google</span></p>
        </li>
      ))}
    </ul>
    <p className="mt-6">
      <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Read all our reviews on Google</a>
    </p>
  </>
);

export const InstallDetails = () => (
  <ul className="grid gap-3 sm:grid-cols-2 max-w-3xl">
    {installDetails.map((d) => (
      <li key={d} className="flex gap-3 text-foreground/85">
        <Check className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
        <span>{d}</span>
      </li>
    ))}
  </ul>
);

export const MobileBar = () => (
  <div className="sm:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
    <div className="grid grid-cols-3 gap-2 px-3 py-2">
      <a href={`tel:${PHONE_TEL}`} className="flex items-center justify-center gap-1.5 rounded-md border border-border py-2.5 text-sm font-semibold text-foreground">
        <Phone className="w-4 h-4" /> Call
      </a>
      <a href={`sms:${PHONE_TEL}`} className="flex items-center justify-center gap-1.5 rounded-md border border-border py-2.5 text-sm font-semibold text-foreground">
        <MessageSquare className="w-4 h-4" /> Text
      </a>
      <a href="/#quote" className="flex items-center justify-center rounded-md bg-primary py-2.5 text-sm font-semibold text-primary-foreground">
        Free quote
      </a>
    </div>
  </div>
);

export const AreasList = () => {
  const pages = Object.fromEntries(cities.map((c) => [c.name, c.path]));
  return (
    <ul className="flex flex-wrap gap-2">
      {serviceAreas.map((name) => (
        <li key={name}>
          {pages[name] ? (
            <Link to={`/service-areas/${pages[name]}`} className="inline-block rounded-full border border-primary/60 px-4 py-1.5 text-sm text-foreground hover:border-primary">
              {name}
            </Link>
          ) : (
            <span className="inline-block rounded-full border border-border px-4 py-1.5 text-sm text-foreground/75">{name}</span>
          )}
        </li>
      ))}
    </ul>
  );
};
