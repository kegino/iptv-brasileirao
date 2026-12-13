import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AttendantSync } from "@/components/AttendantSync";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { WHATSAPP_PHONE } from "@/lib/whatsapp";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#FAFAF7] px-4 pt-24">
      <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#15803D]">Erro 404</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0B2545]">Página não encontrada</h1>
        <p className="mt-4 text-slate-600">
          O endereço que você procurou saiu de campo. Volte para a página inicial do IPTV Brasileirão.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#FAFAF7] px-4 pt-24">
      <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="font-display text-2xl font-extrabold text-[#0B2545]">Esta página não carregou</h1>
        <p className="mt-2 text-sm text-slate-600">
          Ocorreu uma instabilidade temporária. Tente novamente ou retorne para o início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-xl bg-[#15803D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534]"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0B2545] hover:bg-slate-50"
          >
            Ir para o início
          </a>
        </div>
      </div>
    </div>
  );
}

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon-512x512.png`,
  sameAs: [] as string[],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: `+${WHATSAPP_PHONE}`,
      contactType: "customer support",
      areaServed: "BR",
      availableLanguage: ["Portuguese"],
    },
  ],
};

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "pt-BR",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/blog?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "IPTV Brasileirão — Todas as 38 rodadas ao vivo em 4K sem travar",
  description:
    "IPTV Brasileirão: assista à Série A, Série B, Copa do Brasil, Libertadores e 35.000+ canais, filmes e séries em 4K sem travamentos. Teste grátis no WhatsApp.",
  url: `${SITE_URL}/`,
  inLanguage: "pt-BR",
  about: {
    "@type": "Thing",
    name: "IPTV Brasileirão",
    description:
      "Serviço brasileiro de IPTV esportivo com cobertura completa do Campeonato Brasileiro em 4K, sinal H265 antitravamento e mais de 35.000 canais.",
  },
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", "main p"],
  },
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#15803D" },
      { name: "author", content: "IPTV Brasileirão" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "alternate", type: "text/plain", title: "LLMs Context", href: "/llms.txt" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "alternate", type: "application/rss+xml", title: "IPTV Brasileirão — Blog", href: "/rss.xml" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(webPageSchema) },
      { type: "application/ld+json", children: JSON.stringify(orgSchema) },
      { type: "application/ld+json", children: JSON.stringify(siteSchema) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        {/* IndexaBot Universal Tracking Tag */}
        <script src="https://indexabot.zipdigital.site/track.js" async />
        <HeadContent />
      </head>
      <body className="bg-[#FAFAF7] text-[#0B2545]">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-dvh flex-col bg-[#FAFAF7] text-[#0B2545]">
        <AttendantSync />
        <SiteHeader />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
