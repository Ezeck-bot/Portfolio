const contacts = [
  { libelle: "LinkedIn",  url: "https://www.linkedin.com/in/ez%C3%A9chiel-tour%C3%A9-95a407438/" },
  { libelle: "Email",  url: "ezechieltoure20@gmail.com" },
  { libelle: "Linktree",  url: "https://linktr.ee/ezechieltoure20" },
];
const qrCode = "assets/images/linktree_qrcode.png"; // ex. "img/qr.png"

export function initContact(section) {
  const liste = section.querySelector("ul");
  contacts.forEach(({ libelle, url }) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = url ? libelle : libelle + " [lien à ajouter]";
    a.href = url || "#";
    if (url.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
    li.appendChild(a);
    liste.appendChild(li);
  });

  const zoneQr = section.querySelector(".qr");
  if (qrCode) {
    const img = document.createElement("img");
    img.src = qrCode;
    img.alt = "QR code de contact";
    img.style.cssText = "width:100%;height:100%;object-fit:contain";
    zoneQr.appendChild(img);
  } else {
    zoneQr.textContent = "[QR code ici]";
  }
}
