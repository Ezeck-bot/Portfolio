const fenetre = document.getElementById("modal");
const zoneMedia = document.getElementById("mMedia");
let diapos = [];
let courante = 0;
let retourFocus = null;

function afficher(n) {
  courante = (n + diapos.length) % diapos.length;
  diapos.forEach((d, i) => d.classList.toggle("on", i === courante));
  zoneMedia.querySelectorAll(".dots i").forEach((p, i) => p.classList.toggle("on", i === courante));
}

export function ouvrirPopup(item, declencheur, teinte = 150) {
  retourFocus = declencheur;
  zoneMedia.innerHTML = "";
  diapos = [];

  item.media.forEach((m) => {
    const d = document.createElement("div");
    d.className = "slide";
    d.style.setProperty("--h", teinte);
    if (m.t === "yt") {
      const cadre = document.createElement("iframe");
      cadre.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(m.id);
      cadre.title = "Vidéo";
      cadre.allowFullscreen = true;
      d.appendChild(cadre);
    } else if (m.src) {
      const img = document.createElement("img");
      img.src = m.src;
      img.alt = "";
      img.style.cssText = "width:100%;height:100%;object-fit:contain";
      d.appendChild(img);
    } else {
      d.textContent = m.label || "Image";
    }
    zoneMedia.appendChild(d);
    diapos.push(d);
  });

  if (diapos.length > 1) {
    zoneMedia.insertAdjacentHTML("beforeend",
      '<button class="nav2 prev" aria-label="Précédent">◀</button>' +
      '<button class="nav2 next" aria-label="Suivant">▶</button>' +
      '<div class="dots">' + diapos.map(() => "<i></i>").join("") + "</div>");
    zoneMedia.querySelector(".prev").onclick = () => afficher(courante - 1);
    zoneMedia.querySelector(".next").onclick = () => afficher(courante + 1);
  }

  document.getElementById("mTitle").textContent = item.titre;
  document.getElementById("mDate").textContent = item.date;
  const description = document.getElementById("mDesc");
  description.innerHTML = "";
    [].concat(item.long).forEach((ligne) => {
      const p = document.createElement("p");
      p.textContent = ligne;
      description.appendChild(p);
  });

  const zoneLiens = document.getElementById("mLiens");
  zoneLiens.innerHTML = "";
  (item.liens || []).forEach(({ texte, url }) => {
    const a = document.createElement("a");
    a.href = url;
    a.textContent = texte + " ↗";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    zoneLiens.appendChild(a);
  });

  const competences = document.getElementById("mSkills");
  competences.innerHTML = "";
  item.comp.forEach((c) => {
    const li = document.createElement("li");
    li.textContent = c;
    competences.appendChild(li);
  });

  afficher(0);
  fenetre.classList.add("on");
  document.body.style.overflow = "hidden";
  document.getElementById("mClose").focus();
}

function fermerPopup() {
  fenetre.classList.remove("on");
  document.body.style.overflow = "";
  zoneMedia.innerHTML = ""; // arrête aussi une vidéo en cours
  retourFocus?.focus();
}

document.getElementById("mClose").addEventListener("click", fermerPopup);
fenetre.addEventListener("click", (e) => { if (e.target === fenetre) fermerPopup(); });
document.addEventListener("keydown", (e) => {
  if (!fenetre.classList.contains("on")) return;
  if (e.key === "Escape") fermerPopup();
  if (diapos.length > 1 && e.key === "ArrowRight") afficher(courante + 1);
  if (diapos.length > 1 && e.key === "ArrowLeft") afficher(courante - 1);
});
