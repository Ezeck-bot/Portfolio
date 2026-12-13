import { remplirCartes, initFleches } from "./cartes.js";

// media : { t:"img", src:"img/photo.jpg" } ou { t:"img", label:"texte" } ou { t:"yt", id:"IDENTIFIANT_YOUTUBE" }
//media : { t:"img", src:"assets/images/im.jpg" };
const experiences = [
  {
    titre: "Développeur web",
    date: "Avr. 2022 – Juil. 2024, 2 ans 4 mois",
    court: "Intelligence Multimédia, Abidjan",
    long: [
      "En tant que développeur Web Backend, mes principales responsabilités étaient : ",
      "- Conception et mise en place de bases de données pour les différents sites web.",
      "- Développement d’espaces d’administration permettant de gérer et de mettre à jour dynamiquement le contenu des sites.",
      "- Intégration et respect des interfaces Frontend conçues par l’équipe, afin de préserver fidèlement le design et l’expérience utilisateur.",
      "- Suivi et coordination de projets liés au développement et à la programmation.",
      "- Prise de lead sur plusieurs projets de développement, de la conception jusqu’à la mise en production.",
      "- Vulgarisation des concepts et de la logique informatique auprès des clients afin de faciliter leur compréhension des fonctionnalités et des choix techniques."
    ],
    comp: ["JavaScript", "JQuery", "HTML", "CSS", "PHP", "MySQL", "Logiciel Interne", "Node.js", "React"],
    image: "", // image de la carte, ex. "img/exp1.jpg"
    media: [{ t: "img", src:"assets/images/im.jpg", label: "Image 2" }],
  },
];

export function initExperiences(section) {
  const rangee = section.querySelector(".rowwrap");
  remplirCartes(rangee.querySelector(".row"), experiences);
  initFleches(rangee);
}

