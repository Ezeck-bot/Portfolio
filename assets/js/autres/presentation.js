const presentation = {
  photo: "assets/images/IMG_0403.DNG", // ex. "img/moi.jpg"
  paragraphes: [
    "Ezéchiel Touré,",
    "Entrant dans l'informatique par la programmation Web. J'ai au cours de cette période travailler sur plusieurs projets tous différent que les autres.",
    "Dans le but d'en apprendre plus sur ce domaine j'effectue actuellement un Diplôme d'étude Collégiale en techniques de l'informatique jeu video.",
    "Déterminé, sérieux, autonome et conscient du travail qui m'attend, je suis persuadé que je serais un élément moteur au sein de votre structure !",
  ],
};

export function initPresentation(section) {
  const photo = section.querySelector(".photo");
  if (presentation.photo) {
    const img = document.createElement("img");
    img.src = presentation.photo;
    img.alt = "Photo d’Ezéchiel Touré";
    img.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:8px";
    photo.appendChild(img);
  } else {
    photo.textContent = "[Ta photo ici]";
  }

  const texte = section.querySelector(".txt");
  presentation.paragraphes.forEach((contenu) => {
    const p = document.createElement("p");
    p.textContent = contenu;
    texte.appendChild(p);
  });
}
