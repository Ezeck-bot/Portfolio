import { initPresentation } from "./autres/presentation.js";
import { initExperiences }  from "./autres/experiences.js";
import { initFormations }   from "./autres/formations.js";
import { initProjets }      from "./autres/projets.js";
import { initContact }      from "./autres/contact.js";

const sections = [
  { id: "presentation", html: "./sections/presentation.html", init: initPresentation },
  { id: "experiences",  html: "./sections/experiences.html",  init: initExperiences },
  { id: "formations",   html: "./sections/formations.html",   init: initFormations },
  { id: "projets",      html: "./sections/projets.html",      init: initProjets },
  { id: "contact",      html: "./sections/contact.html",      init: initContact },
];

async function charger({ id, html, init }) {
  const el = document.getElementById(id);
  try {
    const reponse = await fetch(html);
    if (!reponse.ok) throw new Error(reponse.status);
    el.innerHTML = await reponse.text();
    init(el); // le JS de la section démarre après son HTML
  } catch (erreur) {
    el.textContent = "Impossible de charger " + html + ". Ouvre le site avec Live Server.";
    console.error(erreur);
  }
}

await Promise.all(sections.map(charger));
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
