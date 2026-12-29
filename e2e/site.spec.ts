import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: "Carreleurs et poseurs de sols en Île-de-France" },
  { path: "/contact", heading: "Demander un devis" },
  { path: "/mentions-legales", heading: "Mentions légales" },
  { path: "/page-inconnue", heading: "Cette page n’existe pas" },
];

for (const { path, heading } of pages) {
  test(`${path} a un seul h1, tient en largeur et passe axe`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);

    await expect(page.getByRole("heading", { level: 1 })).toHaveText([heading]);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth), `${width} px`)
        .toBeLessThanOrEqual(width);
    }
    if (path === "/") {
      // Sur la photo, axe prend le fond de la page pour celui de l'en-tête : on contrôle l'en-tête une fois plein.
      await page.evaluate(() => window.scrollTo({ top: window.innerHeight, behavior: "instant" }));
      await expect(page.locator(".site-header")).toHaveCSS("background-color", "rgb(251, 251, 248)");
      await expect(page.locator(".site-header")).toHaveCSS("color", "rgb(26, 28, 23)");
    }
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(({ id, nodes }) => `${id} ${nodes[0]?.html}`)).toEqual([]);
  });
}

test("les fichiers pour les moteurs pointent vers mitra-btp.com", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  const sitemap = await (await request.get("/sitemap.xml")).text();

  expect(robots).toContain("https://mitra-btp.com/sitemap.xml");
  expect(sitemap).toContain("<loc>https://mitra-btp.com/contact</loc>");
  expect(sitemap).not.toContain("mentions-legales");
  expect((await request.get("/page-inconnue")).status()).toBe(404);
});

test("les liens du menu amènent leur titre sous l'en-tête", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/contact");

  for (const [link, title] of [
    ["Réalisations", "Nos réalisations"],
    ["Chantiers", "Nos chantiers"],
    ["L’entreprise", "De père en fils depuis 25 ans"],
  ]) {
    if (isMobile) await page.getByRole("button", { name: "Ouvrir le menu" }).click();
    await page
      .getByRole("navigation", { name: isMobile ? "Menu" : "Principale" })
      .getByRole("link", { name: link })
      .click();
    await expect(page.getByRole("dialog")).toHaveCount(0);

    const heading = page.getByRole("heading", { name: title });
    await expect(heading).toBeInViewport();
    await expect.poll(async () => (await heading.boundingBox())?.y).toBeGreaterThan(64);
  }
});

test("le logo géant rétrécit jusqu'à prendre la place de celui de l'en-tête", async ({ page }) => {
  await page.goto("/");
  const root = page.locator("html");
  const large = page.locator("[data-hero-section] .wordmark");
  const small = page.locator("[data-header-wordmark]");

  await expect(root).toHaveAttribute("data-hero", "top");
  await expect(small).toBeHidden();
  await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished)));
  const fullWidth = (await large.boundingBox())!.width;

  await page.evaluate(() => window.scrollTo({ top: 200, behavior: "instant" }));
  await expect.poll(async () => (await large.boundingBox())!.width).toBeLessThan(fullWidth * 0.95);

  const distance = await page.evaluate(() => {
    const [hero, header] = ["[data-hero-section] .hero-wordmark", "[data-header-wordmark]"].map(
      (selector) => document.querySelector<HTMLElement>(selector)!,
    );
    return hero.offsetTop + hero.offsetHeight - header.offsetTop - header.offsetHeight;
  });
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), distance);
  await expect(root).toHaveAttribute("data-hero", "docked");
  await expect(small).toBeVisible();
  const [from, to] = [(await large.boundingBox())!, (await small.boundingBox())!];
  for (const side of ["x", "y", "width"] as const) expect(Math.abs(from[side] - to[side]), side).toBeLessThan(1.5);

  await page.evaluate(() => window.scrollBy({ top: 200, behavior: "instant" }));
  await expect(root).toHaveAttribute("data-hero", "past");

  await page.goto("/contact");
  await expect(small).toBeVisible();
});

test("les chantiers s'ouvrent au défilement, ou au toucher sur téléphone", async ({ page, isMobile }) => {
  await page.goto("/");
  const card = page.getByRole("listitem").filter({ hasText: "Crespières Château" });
  const link = card.getByRole("link", { name: "Voir la résidence de Crespières" });
  const list = page.locator("#chantiers");

  if (isMobile) {
    const toggle = card.getByRole("button", { name: "Crespières Château" });
    await expect(link).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(link).toBeVisible();
    await toggle.click();
    await expect(link).toBeHidden();
    return;
  }

  const placeAt = (share: number) =>
    card.evaluate((element, target) => {
      const top = element.getBoundingClientRect().top - window.innerHeight * target;
      window.scrollBy({ top, behavior: "instant" });
    }, share);
  await placeAt(0.9);
  await expect.poll(async () => (await card.boundingBox())!.height).toBeLessThan(180);
  const listHeight = (await list.boundingBox())!.height;
  await placeAt(0.2);
  await expect.poll(async () => (await card.boundingBox())!.height).toBeGreaterThan(260);
  await expect(link).toBeInViewport();
  expect((await list.boundingBox())!.height).toBe(listHeight);
});

test("un chantier fermé s'ouvre quand le clavier atteint son lien", async ({ page, isMobile }) => {
  test.skip(isMobile, "Sur téléphone, le lien d'une carte fermée est hors du parcours clavier.");
  await page.goto("/");
  const link = page.getByRole("link", { name: "Voir le quartier de Clamart" });

  await link.focus();
  await expect(link).toBeInViewport();
  await expect(link.locator("xpath=ancestor::li")).toHaveCSS("background-color", /18, 20, 15|0\.07/);
});

test("la comparaison se règle au clavier et au glisser", async ({ page, isMobile }) => {
  await page.goto("/");
  const slider = page.getByRole("slider");

  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await expect(slider).toHaveValue("51");
  await page.keyboard.press("Home");
  await expect(slider).toHaveValue("0");

  if (isMobile) return;
  await slider.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  const box = (await slider.boundingBox())!;
  await page.mouse.move(box.x + 20, box.y + 200);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.75, box.y + 200, { steps: 5 });
  await page.mouse.up();
  expect(Number(await slider.inputValue())).toBeGreaterThan(70);
});

test("les photos s'agrandissent, défilent et se ferment de trois façons", async ({ page }) => {
  await page.goto("/");
  const firstPhoto = page.getByRole("button", { name: "Agrandir la photo, Hall d’entrée à Romainville" });
  const dialog = page.getByRole("dialog");

  await firstPhoto.click();
  await expect(dialog).toContainText("Hall d’entrée à Romainville");
  await dialog.getByRole("button", { name: "Photo suivante" }).click();
  await expect(dialog).toContainText("autour de la baignoire");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText("antidérapant");

  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(firstPhoto).toBeFocused();

  await firstPhoto.click();
  await dialog.getByRole("button", { name: "Fermer" }).click();
  await expect(dialog).toHaveCount(0);

  await firstPhoto.click();
  await page.mouse.click(5, 5);
  await expect(dialog).toHaveCount(0);
});

test.describe("formulaire de devis", () => {
  test.beforeEach(({ page }) => page.goto("/contact"));

  test("signale les champs vides et place le curseur sur le premier", async ({ page }) => {
    await page.getByRole("button", { name: "Envoyer ma demande" }).click();

    await expect(page.getByLabel("Prénom")).toBeFocused();
    await expect(page.getByText("Indiquez votre prénom.")).toBeVisible();
    await expect(page.getByText("Indiquez une adresse complète")).toBeVisible();
  });

  const fill = async (page: import("@playwright/test").Page) => {
    await page.getByLabel("Prénom").fill("Ana");
    await page.getByLabel("Nom", { exact: true }).fill("Martin");
    await page.getByLabel("Email").fill("ana@exemple.fr");
    await page.getByLabel("Travaux souhaités").fill("Carrelage du salon");
    await page.getByLabel("Votre projet").fill("Pose de 40 m² de carrelage.");
    await page.getByRole("button", { name: "Envoyer ma demande" }).click();
  };

  test("dit que l'envoi a échoué et garde le texte", async ({ page }) => {
    // Le vrai serveur, sans clé Resend, répond par un échec.
    await fill(page);

    await expect(page.getByText("Votre demande n’est pas partie.")).toBeVisible();
    await expect(page.getByLabel("Votre projet")).toHaveValue("Pose de 40 m² de carrelage.");
  });

  test("confirme l'envoi", async ({ page }) => {
    await page.route("/api/contact", (route) => route.fulfill({ json: { ok: true } }));
    await fill(page);

    await expect(page.getByRole("heading", { name: "Votre demande est envoyée" })).toBeFocused();
  });

  test("le serveur refuse une demande invalide", async ({ request }) => {
    expect((await request.post("/api/contact", { data: { email: "x" } })).status()).toBe(400);
    expect((await request.post("/api/contact", { data: "pas du JSON" })).status()).toBe(400);
  });
});
