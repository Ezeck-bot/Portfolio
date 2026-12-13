import { remplirCartes, initFleches } from "./cartes.js";

const formations = [
  {
    titre: "DEC en Technique de l’informatique, Jeux vidéo",
    date: "Août 2024 à Maintennat",
    court: "Collège Bart, Québec",
    long: "Projet pratique Unity, Apprentissage de langage comme C++, C, Python, Kotlin, SQL. Le but était de comprendre c'est quoi l'univers du développemnt de jeu vidéo.",
    comp: ["C++", "C#", "Python", "Git", "Unity", "Unreal Engine", "Raylib", "React", "Node.js", "Kotlin", "SQL"],
    image: "",
    media: [{ t: "img", label: "Image 1" }],
  },
  {
    titre: "Licence professionelle en Informatique",
    date: "Octobre 2017 à Avril 2021",
    court: "Haute études technologiques et commerciales, Bouaké",
    long: "[Cours marquants, projets de session, travaux d’équipe.]",
    comp: ["Algorithmique", "Java", "Python", "Javascript", "Excel", "Access", "SQL"],
    image: "",
    media: [{ t: "img", label: "Image 1" }],
  },
  {
    titre: "Brevet de Technicien Supérieur en Informatique",
    date: "Octobre 2017 à Octobre 2019",
    court: "Haute études technologiques et commerciales, Bouaké",
    long: "[Cours marquants, projets de session, travaux d’équipe.]",
    comp: ["HTML", "CSS", "Pascal", "Javascript", "PHP", "MySQL", "Boostrap", "JQuery"],
    image: "",
    media: [{ t: "img", label: "Image 1" }],
  },
];

export function initFormations(section) {
  const rangee = section.querySelector(".rowwrap");
  remplirCartes(rangee.querySelector(".row"), formations);
  initFleches(rangee);
}
