/*
  Script commun à toutes les pages de Cap Commun.
  1. Affiche le programme (programme.html) et les mesures phares (index.html) à partir de js/programme.js
  2. Anime la boussole 3D et les cartes de l'accueil
  3. Envoie le formulaire « Tenez-moi informé » (rejoindre.html)
  Vous n'avez normalement pas besoin de modifier ce fichier.
*/

// Les visiteurs qui ont demandé « réduire les animations » sur leur appareil n'en auront aucune.
const animationsReduites = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Typographie française : apostrophe courbe, espace insécable avant : ; ? ! % » et après «
const typo = (texte) =>
  texte.replace(/'/g, "\u2019").replace(/ ([:;?!%\u00BB])/g, "\u00A0$1").replace(/\u00AB /g, "\u00AB\u00A0");

// Crée un élément HTML avec une classe et un texte (le texte n'est jamais interprété comme du HTML).
function creer(balise, classe, texte) {
  const el = document.createElement(balise);
  if (classe) el.className = classe;
  if (texte) el.textContent = typo(texte);
  return el;
}

/* ---------- 1. Programme ---------- */

const zoneProgramme = document.getElementById("programme-contenu");
const zonePhares = document.getElementById("phares-liste");

if ((zoneProgramme || zonePhares) && typeof PROGRAMME === "undefined") {
  const aide = creer("p", "alerte", "Le programme n'a pas pu s'afficher : le fichier js/programme.js contient une erreur (souvent une virgule ou un guillemet oublié).");
  (zoneProgramme || zonePhares).replaceWith(aide);
} else {
  if (zoneProgramme) afficherProgramme();
  if (zonePhares) afficherPhares();
}

function afficherProgramme() {
  const sommaire = document.getElementById("sommaire-liste");
  PROGRAMME.forEach((theme, i) => {
    const n = i + 1;

    const lien = creer("a", null, theme.titre);
    lien.href = "#" + theme.id;
    lien.prepend(creer("span", "num", String(n)));
    const entree = creer("li");
    entree.append(lien);
    sommaire.append(entree);

    const section = creer("section", "theme");
    section.id = theme.id;
    section.setAttribute("aria-labelledby", theme.id + "-titre");
    const titre = creer("h2", null, theme.titre);
    titre.id = theme.id + "-titre";
    titre.prepend(creer("span", "num", String(n)));
    const liste = creer("ol", "mesures");
    theme.mesures.forEach((mesure, j) => {
      const li = creer("li", "mesure");
      li.id = `mesure-${n}-${j + 1}`;
      const corps = creer("div");
      corps.append(creer("h3", null, mesure.titre));
      if (mesure.detail) corps.append(creer("p", null, mesure.detail));
      li.append(creer("span", "num", `${n}.${j + 1}`), corps);
      liste.append(li);
    });
    const retour = creer("a", "retour", "Retour au sommaire");
    retour.href = "#sommaire";
    section.append(titre, liste, retour);
    zoneProgramme.append(section);
  });
}

function afficherPhares() {
  PROGRAMME.forEach((theme, i) => {
    theme.mesures.forEach((mesure, j) => {
      if (!mesure.phare) return;
      const carte = creer("a", "phare");
      carte.href = `programme.html#mesure-${i + 1}-${j + 1}`;
      carte.append(
        creer("span", "phare__theme", `${i + 1}.${j + 1} – ${theme.titre}`),
        creer("span", "phare__titre", mesure.titre)
      );
      const li = creer("li");
      li.append(carte);
      zonePhares.append(li);
    });
  });
}

/* ---------- 2. Animations 3D (accueil) ---------- */

if (!animationsReduites) {
  // La boussole s'incline quand on fait défiler la page ou qu'on bouge la souris.
  const hero = document.querySelector(".hero");
  const scene = document.querySelector(".boussole__scene");
  if (hero && scene) {
    let sourisX = 0, sourisY = 0, defilement = 0, prevu = false;
    const appliquer = () => {
      prevu = false;
      scene.style.setProperty("--rx", 55 - sourisY * 10 + defilement * 14 + "deg");
      scene.style.setProperty("--rz", -20 + sourisX * 16 + "deg");
    };
    const demander = () => { if (!prevu) { prevu = true; requestAnimationFrame(appliquer); } };
    addEventListener("scroll", () => { defilement = Math.min(scrollY / innerHeight, 1); demander(); }, { passive: true });
    if (matchMedia("(pointer: fine)").matches) {
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        sourisX = (e.clientX - r.left) / r.width - 0.5;
        sourisY = (e.clientY - r.top) / r.height - 0.5;
        demander();
      });
    }
  }

  // Les cartes des idées fondatrices se redressent quand elles arrivent à l'écran.
  if ("IntersectionObserver" in window) {
    const observateur = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("est-visible"); observateur.unobserve(e.target); }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll("[data-reveler]").forEach((groupe) => {
      groupe.classList.add("a-reveler");
      observateur.observe(groupe);
    });
  }

  // Les mesures phares s'inclinent sous la souris (ordinateur uniquement).
  if (zonePhares && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    zonePhares.querySelectorAll(".phare").forEach((carte) => {
      carte.addEventListener("pointermove", (e) => {
        const r = carte.getBoundingClientRect();
        carte.style.setProperty("--ty", ((e.clientX - r.left) / r.width - 0.5) * 12 + "deg");
        carte.style.setProperty("--tx", (0.5 - (e.clientY - r.top) / r.height) * 12 + "deg");
      });
      carte.addEventListener("pointerleave", () => { carte.style.removeProperty("--tx"); carte.style.removeProperty("--ty"); });
    });
  }
}

/* ---------- 3. Formulaire « Tenez-moi informé » ---------- */

const formulaire = document.getElementById("formulaire-info");
if (formulaire) {
  const statut = document.getElementById("formulaire-statut");
  const bouton = formulaire.querySelector("button[type=submit]");
  const libelle = bouton.textContent;
  const afficher = (type, message) => {
    statut.className = "statut statut--" + type;
    statut.textContent = typo(message);
  };

  formulaire.addEventListener("submit", async (e) => {
    e.preventDefault();
    // Tant que l'adresse Formspree n'est pas renseignée, on le dit clairement au lieu de faire semblant.
    if (formulaire.action.includes("VOTRE_ID")) {
      afficher("erreur", "Le formulaire n'est pas encore activé : aucune donnée n'a été envoyée. Revenez bientôt !");
      return;
    }
    bouton.disabled = true;
    bouton.textContent = "Envoi en cours…";
    afficher("info", "Envoi en cours…");
    try {
      const reponse = await fetch(formulaire.action, {
        method: "POST",
        body: new FormData(formulaire),
        headers: { Accept: "application/json" },
      });
      if (reponse.ok) {
        formulaire.reset();
        afficher("succes", "Merci, votre inscription est bien enregistrée. Nous vous écrirons dès l'ouverture des adhésions.");
      } else if (reponse.status === 429) {
        afficher("erreur", "Votre inscription n'a pas été enregistrée : trop d'envois en peu de temps. Réessayez dans quelques minutes.");
      } else {
        afficher("erreur", `Votre inscription n'a pas été enregistrée (erreur ${reponse.status}). Réessayez plus tard.`);
      }
    } catch {
      afficher("erreur", "Votre inscription n'a pas été envoyée : la connexion a échoué. Vérifiez votre accès à Internet et réessayez.");
    } finally {
      bouton.disabled = false;
      bouton.textContent = libelle;
    }
  });
}
