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
// English at the root, French under /fr/: both share the same file names, so the language menu lands on the same page.
const section = (label, fr, dir, pages, collapsed = true) => ({
  label, translations: { fr }, collapsed, items: pages.map((p) => `${dir}/${p}`),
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
      description: "The documentation of Nemos Desktop, the free and open source AI assistant that keeps your data on your computer.",
      logo: { src: "./src/assets/logo.png", alt: "" },
      favicon: "/icon-192.png",
      defaultLocale: "root",
      locales: { root: { label: "English", lang: "en" }, fr: { label: "Français", lang: "fr" } },
      components: { Hero: "./src/components/Accueil.astro" },
      customCss: ["./src/styles/nemos.css"],
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/nemos-suite/nemos-desktop" }],
      editLink: { baseUrl: `${repo}/edit/main/` },
      lastUpdated: true,
      sidebar: [
        section("Get started", "Démarrer", "start", ["install", "first-launch", "choose-your-ai", "first-meeting", "window-tour"], false),
        section("Meetings", "Réunions", "meetings", ["record", "transcript", "improve-notes", "find", "share", "tasks", "calendar", "consent"], false),
        section("Chat", "Dialogue", "chat", ["talk", "voice", "documents", "memory"]),
        section("Dictation", "Dictée", "dictation", ["dictate", "dictionary"]),
        section("Assistant and computer", "Assistant et ordinateur", "computer", ["assistant", "control", "permissions"]),
        section("Code", "Code", "code", ["sessions", "context-and-github"]),
        section("Focus", "Focus", "focus", ["stay-focused"]),
        section("Agents and skills", "Agents et skills", "agents", ["agents", "skills", "design"]),
        section("Connected services", "Services connectés", "services", ["connect", "mcp", "nemos-in-other-ai"]),
        section("AI models", "Modèles d'IA", "models", ["lists", "local", "costs"]),
        section("Your data", "Tes données", "data", ["where-your-data-goes", "backup", "files"]),
        section("Help", "Aide", "help", ["shortcuts", "troubleshooting", "mac-and-linux", "updates"]),
      ],
    }),
  ],
});
