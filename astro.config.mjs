import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import starlight from "@astrojs/starlight";

// French typography: no line may start with « ? », « : » or a closing quote.
const noBreak = {
  name: "no-break",
  text(node, ctx) {
    const value = node.value.replace(/ (?=[?!:;»])/g, "\u00a0").replace(/« /g, "«\u00a0");
    if (value !== node.value) ctx.replaceNode(node, { type: "text", value });
  },
};

const repo = "https://github.com/nemos-suite/docs";
const section = (label, dir, pages, collapsed = true) => ({
  label, collapsed, items: pages.map((p) => `${dir}/${p}`),
});

export default defineConfig({
  // On a custom domain (docs.nemos-suite.com): change `site` and remove `base`. Links in pages are relative, they keep working.
  site: "https://nemos-suite.github.io",
  base: "/docs",
  trailingSlash: "always",
  markdown: { processor: satteri({ mdastPlugins: [noBreak] }) },
  integrations: [
    starlight({
      title: "Nemos",
      description: "La documentation de Nemos Desktop, l'assistant IA gratuit et open source qui garde tes données sur ton ordinateur.",
      logo: { src: "./src/assets/logo.png", alt: "" },
      favicon: "/icon-192.png",
      defaultLocale: "fr",
      locales: { fr: { label: "Français", lang: "fr" } },
      components: { Hero: "./src/components/Accueil.astro" },
      customCss: ["./src/styles/nemos.css"],
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/nemos-suite/nemos-desktop" }],
      editLink: { baseUrl: `${repo}/edit/main/` },
      lastUpdated: true,
      sidebar: [
        section("Démarrer", "demarrer", ["installer", "premier-lancement", "choisir-son-ia", "premiere-reunion", "tour-de-la-fenetre"], false),
        section("Réunions", "reunions", ["enregistrer", "transcription", "ameliorer-ses-notes", "retrouver", "partager", "taches", "agenda", "consentement"], false),
        section("Dialogue", "dialogue", ["discuter", "voix", "documents", "memoire"]),
        section("Dictée", "dictee", ["dicter", "dictionnaire"]),
        section("Assistant et ordinateur", "ordinateur", ["assistant", "controle", "autorisations"]),
        section("Code", "code", ["sessions", "contexte-et-github"]),
        section("Focus", "focus", ["se-concentrer"]),
        section("Agents et skills", "agents", ["agents", "skills", "design"]),
        section("Services connectés", "services", ["connecter", "mcp", "nemos-dans-d-autres-ia"]),
        section("Modèles d'IA", "modeles", ["listes", "en-local", "couts"]),
        section("Tes données", "donnees", ["ou-vont-tes-donnees", "sauvegarder", "fichiers"]),
        section("Aide", "aide", ["raccourcis", "depannage", "mac-et-linux", "mises-a-jour"]),
      ],
    }),
  ],
});
