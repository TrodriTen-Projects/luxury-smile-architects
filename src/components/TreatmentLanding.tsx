import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { SectionReveal } from "@/components/SectionReveal";
import { Button } from "@/components/ui/button";
import { ImageComparison } from "@/components/ui/image-comparison";
import { useContent } from "@/lib/content";
import { useLocalePath } from "@/lib/use-locale-path";
import { useSeo } from "@/lib/seo";

/**
 * One page per treatment, written for the search people actually type
 * (¬´carillas de porcelana Madrid¬ª). Copy lives under `landing.<pageId>` in the
 * locale files; this component only lays it out, so a new treatment page is a
 * route, a two-line page file and its texts.
 */

interface Item {
  title: string;
  description: string;
}

interface Faq {
  q: string;
  a: string;
}

interface Pair {
  before: string;
  after: string;
}

export function TreatmentLanding({
  pageId,
  image,
  pairs,
}: {
  pageId: string;
  image: string;
  pairs: Pair[];
}) {
  const { t } = useTranslation();
  const p = useLocalePath();
  const key = `landing.${pageId}`;
  const faqs = t(`${key}.faqs`, { returnObjects: true }) as Faq[];
  useSeo({ pageId, image, faqs: Array.isArray(faqs) ? faqs : [] });
  const content = useContent();
  const intro = t(`${key}.intro`, { returnObjects: true }) as string[];
  const benefits = t(`${key}.benefits`, { returnObjects: true }) as Item[];
  const steps = t(`${key}.steps`, { returnObjects: true }) as Item[];
  const whatsapp = `https://wa.me/${content.business.whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
    t(`${key}.waMessage`),
  )}`;

  return (
    <>
      <header className="px-6 pb-14 pt-36 lg:px-12 lg:pb-20 lg:pt-48">
        <div className="mx-auto grid max-w-[1400px] items-end gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionReveal>
              <span className="eyebrow">{t(`${key}.kicker`)}</span>
            </SectionReveal>
            <SectionReveal delay={0.08}>
              <h1 className="display mt-7 text-[clamp(2.4rem,6vw,5.2rem)] text-foreground">
                {t(`${key}.title`)}
              </h1>
            </SectionReveal>
            <SectionReveal delay={0.16}>
              <p className="mt-7 max-w-xl font-sans text-lg font-light text-muted">
                {t(`${key}.subtitle`)}
              </p>
            </SectionReveal>
            <SectionReveal delay={0.24}>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Button asChild size="lg">
                  <Link to={p("contact")}>{t("common.bookCta")}</Link>
                </Button>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-2 font-sans text-[0.72rem] uppercase tracking-[0.2em] text-gold"
                >
                  {t("common.whatsappFloat")}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </SectionReveal>
          </div>
          <SectionReveal delay={0.12}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] border border-border">
              <img
                src={image}
                alt={t(`${key}.imageAlt`)}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </SectionReveal>
        </div>
      </header>

      <section className="px-6 pb-24 lg:px-12">
        <div className="mx-auto max-w-3xl space-y-6">
          {Array.isArray(intro) &&
            intro.map((paragraph, i) => (
              <SectionReveal key={i} delay={i * 0.05}>
                <p className="font-sans text-lg font-light leading-relaxed text-foreground/85">
                  {paragraph}
                </p>
              </SectionReveal>
            ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-surface px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-[1400px]">
          <SectionReveal>
            <h2 className="display text-[clamp(1.9rem,4vw,3.4rem)] text-foreground">
              {t(`${key}.benefitsTitle`)}
            </h2>
          </SectionReveal>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {Array.isArray(benefits) &&
              benefits.map((item, i) => (
                <SectionReveal key={item.title} delay={(i % 3) * 0.06}>
                  <div className="border-t border-gold/40 pt-6">
                    <h3 className="font-serif text-xl text-foreground">{item.title}</h3>
                    <p className="mt-3 font-sans text-sm font-light leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </SectionReveal>
              ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-[1400px]">
          <SectionReveal>
            <h2 className="display text-[clamp(1.9rem,4vw,3.4rem)] text-foreground">
              {t(`${key}.stepsTitle`)}
            </h2>
          </SectionReveal>
          <ol className="mt-14 grid gap-10 lg:grid-cols-3">
            {Array.isArray(steps) &&
              steps.map((step, i) => (
                <SectionReveal as="li" key={step.title} delay={i * 0.08}>
                  <span className="font-serif text-4xl text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-serif text-xl text-foreground">{step.title}</h3>
                  <p className="mt-3 font-sans text-sm font-light leading-relaxed text-muted">
                    {step.description}
                  </p>
                </SectionReveal>
              ))}
          </ol>
          <SectionReveal delay={0.1}>
            <p className="mt-12 max-w-2xl font-sans text-sm font-light text-muted">
              {t(`${key}.travel`)}
            </p>
          </SectionReveal>
        </div>
      </section>

      {pairs.length > 0 && (
        <section className="px-6 pb-24 lg:px-12">
          <div className="mx-auto max-w-[1400px]">
            <SectionReveal>
              <h2 className="display text-[clamp(1.9rem,4vw,3.4rem)] text-foreground">
                {t(`${key}.resultsTitle`)}
              </h2>
            </SectionReveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {pairs.map((pair, i) => (
                <SectionReveal key={pair.after} delay={i * 0.06}>
                  <div className="overflow-hidden rounded-[3px] border border-border">
                    <ImageComparison
                      beforeSrc={pair.before}
                      afterSrc={pair.after}
                      beforeLabel={t("results.before")}
                      afterLabel={t("results.after")}
                      beforeAlt={`${t(`${key}.kicker`)}, ${t("results.before")}`}
                      afterAlt={`${t(`${key}.kicker`)}, ${t("results.after")}`}
                      className="aspect-[4/3]"
                    />
                  </div>
                </SectionReveal>
              ))}
            </div>
            <SectionReveal delay={0.1}>
              <Link
                to={p("results")}
                className="link-underline mt-8 inline-flex items-center gap-2 font-sans text-[0.72rem] uppercase tracking-[0.2em] text-gold"
              >
                {t("common.viewResults")}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </SectionReveal>
          </div>
        </section>
      )}

      <section className="border-t border-border/60 px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <SectionReveal>
            <h2 className="display text-[clamp(1.9rem,4vw,3.4rem)] text-foreground">
              {t(`${key}.faqTitle`)}
            </h2>
          </SectionReveal>
          <div className="mt-12 divide-y divide-border/60 border-y border-border/60">
            {Array.isArray(faqs) &&
              faqs.map((faq) => (
                <details key={faq.q} className="group py-6">
                  <summary className="cursor-pointer list-none font-serif text-lg text-foreground marker:hidden group-open:text-gold">
                    {faq.q}
                  </summary>
                  <p className="mt-4 font-sans text-sm font-light leading-relaxed text-muted">
                    {faq.a}
                  </p>
                </details>
              ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-32 lg:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-8 rounded-[3px] border border-gold/40 bg-gold/[0.06] px-8 py-16 text-center">
          <h2 className="display max-w-2xl text-[clamp(1.8rem,4vw,3rem)] text-foreground">
            {t(`${key}.ctaTitle`)}
          </h2>
          <p className="max-w-xl font-sans font-light text-muted">{t(`${key}.ctaText`)}</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Button asChild size="lg">
              <Link to={p("contact")}>{t("common.bookCta")}</Link>
            </Button>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-2 font-sans text-[0.72rem] uppercase tracking-[0.2em] text-gold"
            >
              {t("common.whatsappFloat")}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
