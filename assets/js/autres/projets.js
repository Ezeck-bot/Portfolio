import { remplirCartes } from "./cartes.js";

const projets = [
  { 
    titre: "Projet pratique fin de session (Run IT Up)", 
    date: "Janvier 2026 à Maintenant", 
    court: "Unity, terrain et routes en spline.",
    long: "Il est demandé à chaque étudiant finissant de faire un projet sur le jeu de leur choix. Mon jeu se nomme Run IT Up et est un jeu de voiture avec des missions à effectuer.", 
    comp: ["C#", "Unity"], 
    image: "",
    liens: [
      { texte: "Voir le code sur GitHub", url: "https://github.com/Ezeck-bot/RunItUp" }
    ],
    media: [{ t: "yt", id: "PybdvWW_7SY" }, { t: "img", src: "assets/images/run2.jpg", label: "Capture 1" }, { t: "img", src: "assets/images/run1.jpg", label: "Capture 2" },{ t: "yt", id: "AqYfaLBIR4U" }] 
  },
  { 
    titre: "Engin de Jeu", 
    date: "Août 2026 à Maintenant", 
    court: "Jeu avec moteur maison et SDL.",
    long: "Faire un jeu en gardant une séparation de code engin/jeu la plus rigoureuse possible. Le but est de pouvoir réutiliser le code « engin » pour faire d’autres jeux. ", 
    comp: ["C++", "SDL", "Git", "C"], 
    image: "",
    liens: [
      { texte: "Voir le code sur GitHub", url: "https://github.com/Ezeck-bot/EnginDeJeu" } 
    ],
    media: [{ t: "yt", id: "VOaJrBJmdI8" }] 
  },
  
  { 
    titre: "DiscordWish", 
    date: "Janvier 2026 à Mai 2026", 
    court: "Client-serveur basé sur le protocole IRC.",
    long: "Ce projet consiste a mettre en place une architecture client-serveur qui se base sur le protocole IRC. Il a été fait en groupe ou j'avais la resposabilité de faire le serveur. Pour la partie serveur, j'ai fait une application serveur qui roule principalement en ligne de commande. Toutesfois j'ai pu concevoir une interface graphique facilitilé l'utilisateur en utilisant Dear ImGui. Le serveur doit être implémenté en C++ pour l'interface. L'utilisation de test unitaire est aussi primordial. Pour faciliter la coordination l'utilisation de GIT et GitHub était recommandé.", 
    comp: ["C++", "Git", "GitHub", "Dear ImGui", "Raylib", "Test unitaire", "Programmation orientée objet", "IRC"], 
    image: "",
    liens: [
      { texte: "Voir le code sur GitHub", url: "https://github.com/Ezeck-bot/RunItUp" }
    ],
    media: [{ t: "img", src: "assets/images/discordWish.jpg", label: "Capture 1" }] 
  },
  { 
    titre: "Jeu Astéroïde", 
    date: "Janvier 2025 à Mai 2025", 
    court: "Refaire le célèbre jeu Astéroïde.",
    long: "Refaire le célèbre jeu Astéroïde mais à notre sauce au moyen de la biblothèque Raylib tout en respectant les règles de la programmation orientée objet.", 
    comp: ["C++", "Programmation orientée objet", "Raylib", "Git", "GitHub"], 
    image: "",
    liens: [
      { texte: "Voir le code sur GitHub", url: "https://github.com/Ezeck-bot/asteroid" }
    ],
    media: [{ t: "yt", id: "0S1OXaqqJSQ"}]
  },
  { 
    titre: "Jeu Breakout", 
    date: "Janvier 2025 à Mai 2025", 
    court: "Refaire le célèbre jeu Breakout.",
    long: "Refaire le célèbre jeu Breakout mais à notre sauce au moyen de la biblothèque Raylib tout en respectant les règles de la programmation orientée objet. L'utilisation de l'héritatge et du polymorphisme est obligatoire.", 
    comp: ["C++", "Programmation orientée objet", "Raylib", "Git", "GitHub", "Héritage", "Polymorphisme"], 
    image: "",
    liens: [
      { texte: "Voir le code sur GitHub", url: "https://github.com/Ezeck-bot/breakoutHeritagePolymorphisme" }
    ],
    media: [{ t: "img", label: "Capture 1" }] 
  },
  { 
    titre: "Réalisateur du jeu TicTacToe", 
    date: "Août 2026 à Septembre 2026", 
    court: "Jeu TicTacToe en python.",
    long: "Le but de cet exercice est de créer un jeu TicTacToe en python en utilisant un algotithme de recherche minimax. Après que le joueur ai fait son choix, l'ordinateur simule le meilleur choix possible pour gagner ou faire match nul.", 
    comp: ["Python", "Algorithmique", "Minimax", "Utilisation du package python uv", "Test unitaire", "Git", "GitHub"], 
    image: "",
    liens: [
      { texte: "Voir le code sur GitHub", url: "https://github.com/Ezeck-bot/TictacToe" }
    ],
    media: [{ t: "yt", id: "SvDvwHNUC3U" }] 
  },
  { 
    titre: "Pagerank", 
    date: "Septembre 2026 à Octobre 2026", 
    court: "Mise en place de l'algorithme PageRank.",
    long: "Le but de cet exercice est de mettre en place l'algorithme PageRank en python. L'algorithme PageRank est un algorithme de classement des pages web qui a été développé par Larry Page et Sergey Brin, les fondateurs de Google. Il est utilisé pour déterminer l'importance relative des pages web dans un réseau de liens hypertextes.", 
    comp: ["Python", "Algorithmique", "Algorithme", "Utilisation du package python uv", "Test unitaire", "Git", "GitHub"], 
    image: "",
    liens: [
      { texte: "Voir le code sur GitHub", url: "https://github.com/Ezeck-bot/TP2_IA2" }
    ],
    media: [{ t: "img", src: "assets/images/pagerank.png", label: "Capture 1" }] 
  },
  { 
    titre: "Le jeu de Nim", 
    date: "Septembre 2026 à Octobre 2026", 
    court: "Mise en place du jeu de Nim en python.",
    long: "Dans le jeu de Nim, deux joueurs s'affrontent pour vider tour-à-tour des tas d'objets. À chaque tour, un joueur retire un nombre quelconque d'objets d'un tas. Le joueur qui prend le dernier objet des tas a perdu. Nous utiliserons le *Q-Learning* pour entraîner un agent à jouer au Nim.", 
    comp: ["Python", "Algorithmique", "Algorithme", "Utilisation du package python uv", "Test unitaire", "Git", "GitHub"], 
    image: "",
    liens: [
      { texte: "Voir le code sur GitHub", url: "https://github.com/Ezeck-bot/JeuDeNim_IA2" }
    ],
    media: [{ t: "yt", id: "3RoHeO0-qjw"}] 
  },
];

export function initProjets(section) {
  remplirCartes(section.querySelector(".grid"), projets);
}
