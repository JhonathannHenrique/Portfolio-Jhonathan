// Roda depois do `vite build`. Faz três coisas no dist/:
// 1. coloca a página já renderizada dentro do index.html (Google e IAs leem sem rodar JavaScript);
// 2. coloca no <head> a ficha do negócio (JSON-LD) com as mesmas perguntas da página;
// 3. gera o llms.txt com os mesmos textos.
// No fim confere título, descrição, H1 único e FAQ igual entre página e ficha.
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, business, faq, profile } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const indexPath = path.join(dist, "index.html");
let html = await readFile(indexPath, "utf8");

const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

const title = decode(html.match(/<title>([^<]*)<\/title>/)[1].trim());
const description = decode(html.match(/<meta\s+name="description"\s+content="([^"]*)"/)[1].trim());

// 1. Página pré-renderizada
const appHtml = render();
if (!html.includes('<div id="root"></div>')) throw new Error("index.html sem <div id=\"root\"></div>");
html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

// 2. Ficha do negócio
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${business.url}#negocio`,
      name: business.name,
      url: business.url,
      description,
      telephone: business.phone,
      email: profile.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: business.city,
        addressRegion: business.state,
        addressCountry: "BR",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      areaServed: [
        { "@type": "Country", name: "Brasil" },
        { "@type": "AdministrativeArea", name: business.region },
        { "@type": "City", name: business.city },
      ],
      knowsAbout: business.searches,
      paymentAccepted: business.payment,
      sameAs: [profile.github, profile.linkedin],
      makesOffer: business.services.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, areaServed: business.city },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${business.url}#perguntas`,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};
const jsonLdTag = `<script type="application/ld+json">${JSON.stringify(jsonLd, null, 2).replace(/</g, "\\u003c")}</script>\n  `;
html = html.replace("</head>", `${jsonLdTag}</head>`);
await writeFile(indexPath, html);

// 3. llms.txt
const llms = `# ${business.name}

> ${description}

${business.intro} Peça seu orçamento pelo WhatsApp: ${business.whatsapp}.

## Serviços
${business.services.map((s) => `- ${s}`).join("\n")}

## Contato
- WhatsApp: ${business.whatsapp} (https://wa.me/${business.phone.replace("+", "")})
- E-mail: ${profile.email}
- Cidade: ${business.city}, ${business.state}
- Atende: todo o Brasil, a partir de ${business.city}, no ${business.region}
- Horário: ${business.hours}
- Pagamento: ${business.payment}

## Perguntas frequentes
${faq.map((item) => `### ${item.question}\n${item.answer}`).join("\n\n")}

## Links
- [Site](${business.url})
- [GitHub](${profile.github})
- [LinkedIn](${profile.linkedin})
`;
await writeFile(path.join(dist, "llms.txt"), llms);

await rm(ssrDir, { recursive: true, force: true });

// Conferência
const problems = [];
if (title.length > 60) problems.push(`título com ${title.length} caracteres (máx. 60)`);
if (description.length > 155) problems.push(`descrição com ${description.length} caracteres (máx. 155)`);
const h1s = html.match(/<h1[\s>]/g) || [];
if (h1s.length !== 1) problems.push(`${h1s.length} H1 na página (precisa ser 1)`);
const visible = decode(appHtml.replace(/<!-- -->/g, ""));
for (const item of faq) {
  if (!visible.includes(item.question) || !visible.includes(item.answer)) {
    problems.push(`pergunta fora da página: ${item.question}`);
  }
}
if (problems.length) {
  console.error("Prerender: problemas encontrados:\n- " + problems.join("\n- "));
  process.exit(1);
}
console.log(`Prerender ok: título ${title.length}/60, descrição ${description.length}/155, 1 H1, ${faq.length} perguntas iguais na página e na ficha.`);
