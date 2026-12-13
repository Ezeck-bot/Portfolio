import { ouvrirPopup } from "./popup.js";

let compteur = 0; // sert à donner une couleur différente à chaque carte vide

export function remplirCartes(conteneur, elements) {
  elements.forEach((item) => {
    const teinte = (compteur++ * 47 + 150) % 360;
    const carte = document.createElement("button");
    carte.className = "card";
    carte.type = "button";
    carte.innerHTML = '<div class="thumb"></div><div class="body"><div class="date"></div><h3></h3><p></p></div>';

    const vignette = carte.querySelector(".thumb");
    vignette.style.setProperty("--h", teinte);
    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = "";
      img.style.cssText = "width:100%;height:100%;object-fit:cover";
      vignette.appendChild(img);
    } else {
      vignette.textContent = "Cliquer pour voir plus";
    }

    carte.querySelector(".date").textContent = item.date;
    carte.querySelector("h3").textContent = item.titre;
    carte.querySelector("p").textContent = item.court;
    carte.addEventListener("click", () => ouvrirPopup(item, carte, teinte));
    conteneur.appendChild(carte);
  });
}

export function initFleches(wrap) {
  const rangee = wrap.querySelector(".row");
  const gauche = wrap.querySelector(".arrow.left");
  const droite = wrap.querySelector(".arrow:not(.left)");

  const maj = () => {
    gauche.hidden = rangee.scrollLeft < 10;
    droite.hidden = rangee.scrollLeft + rangee.clientWidth >= rangee.scrollWidth - 10;
  };

  gauche.onclick = () => rangee.scrollBy({ left: -300, behavior: "smooth" });
  droite.onclick = () => rangee.scrollBy({ left: 300, behavior: "smooth" });
  rangee.addEventListener("scroll", maj);
  window.addEventListener("resize", maj);
  maj();
}
