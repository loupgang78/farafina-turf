const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
}

const raceData = {
  1: {
    number: "C1",
    category: "Prix Farafina — Plat",
    name: "7 partants · 1 600 m · Bon",
    time: "13:30",
    favorite: ["6", "Sangoro", "J. Diallo · T. Coulibaly"],
    base: ["2", "Baobab Star", "M. Sarr · Écurie W"],
    outsider: ["11", "Teranga", "A. Koné · J. Bamba"],
    comment: "Cheval régulier, engagé en fin de corde avec un bon parcours attendu."
  },
  2: {
    number: "C2",
    category: "Prix des Savanes — Hand.",
    name: "9 partants · 2 000 m · Souple",
    time: "14:05",
    favorite: ["4", "Mali Flash", "A. Traoré · Écurie N"],
    base: ["8", "Roi du Sahel", "S. N'Diaye · J. Fall"],
    outsider: ["12", "Djoliba", "M. Keita · A. Sy"],
    comment: "Excellent dernier travail. À suivre dans une course où le rythme devrait convenir."
  },
  3: {
    number: "C3",
    category: "Prix du Marché — Réserve",
    name: "8 partants · 1 400 m · Bon",
    time: "14:40",
    favorite: ["3", "Nafadji", "C. Sow · M. Barry"],
    base: ["7", "Kora Dream", "A. Koné · Écurie M"],
    outsider: ["10", "Binta", "F. Camara · P. Diop"],
    comment: "La base possède une bonne pointe de vitesse. Les places sont ouvertes."
  },
  4: {
    number: "C4",
    category: "Grand Prix R1 — Listed",
    name: "10 partants · 2 400 m · Bon souple",
    time: "15:15",
    favorite: ["5", "Niger Royal", "J. Diallo · T. Coulibaly"],
    base: ["1", "Atlas", "M. Sarr · Écurie W"],
    outsider: ["9", "Wati", "S. N'Diaye · J. Fall"],
    comment: "Le parcours longue distance mettra en valeur sa tenue et ses derniers mètres.",
    tierce: "5 - 1 - 9",
    quarte: "5 - 1 - 9 - 7",
    quinte: "5 - 1 - 9 - 7 - 3"
  },
  5: {
    number: "C5",
    category: "Prix de la Cascade — Plat",
    name: "11 partants · 1 800 m · Bon",
    time: "15:50",
    favorite: ["7", "Soleil Noir", "C. Sow · M. Barry"],
    base: ["3", "Mandingue", "J. Diallo · T. Coulibaly"],
    outsider: ["12", "Rivière", "A. Koné · J. Bamba"],
    comment: "Une arrivée ouverte après une course disputée au train moyen.",
    tierce: "7 - 3 - 12",
    quarte: "7 - 3 - 12 - 5",
    quinte: "7 - 3 - 12 - 5 - 10"
  },
  6: {
    number: "C6",
    category: "Prix de l'Horizon — Hand.",
    name: "10 partants · 2 200 m · Souple",
    time: "16:25",
    favorite: ["1", "Farafina", "M. Sarr · Écurie W"],
    base: ["6", "Tamala", "S. N'Diaye · J. Fall"],
    outsider: ["9", "Kankan", "F. Camara · P. Diop"],
    comment: "Le favori profite de sa tenue, tandis que Tamala reste une base sérieuse.",
    tierce: "1 - 6 - 9",
    quarte: "1 - 6 - 9 - 4",
    quinte: "1 - 6 - 9 - 4 - 8"
  },
  7: {
    number: "C7",
    category: "Prix du Niger — Réserve",
    name: "9 partants · 1 600 m · Bon",
    time: "17:00",
    favorite: ["8", "Mansa Musa", "A. Traoré · Écurie N"],
    base: ["2", "Sankara", "C. Sow · M. Barry"],
    outsider: ["11", "Coton Rouge", "A. Koné · J. Bamba"],
    comment: "Une sélection homogène où l'observation des premiers 200 mètres sera déterminante.",
    tierce: "8 - 2 - 11",
    quarte: "8 - 2 - 11 - 5",
    quinte: "8 - 2 - 11 - 5 - 7"
  },
  8: {
    number: "C8",
    category: "Grand Prix Farafina — Quinté",
    name: "12 partants · 2 000 m · Bon souple",
    time: "17:35",
    favorite: ["4", "Sahel Winner", "J. Diallo · T. Coulibaly"],
    base: ["6", "Lion du Fleuve", "M. Sarr · Écurie W"],
    outsider: ["10", "Kibaru", "S. N'Diaye · J. Fall"],
    comment: "Course support du Quinté. Sahel Winner peut tenir sa place, avec une base fiable.",
    tierce: "4 - 6 - 10",
    quarte: "4 - 6 - 10 - 2",
    quinte: "4 - 6 - 10 - 2 - 8"
  }
};

const raceTabs = document.querySelectorAll(".race-tab");
const raceFields = {
  number: document.querySelector("#race-number"),
  category: document.querySelector("#race-category"),
  name: document.querySelector("#race-name"),
  time: document.querySelector("#race-time"),
  favoriteNumber: document.querySelector("#favorite-number"),
  favoriteName: document.querySelector("#favorite-name"),
  favoriteDetails: document.querySelector("#favorite-details"),
  baseNumber: document.querySelector("#base-number"),
  baseName: document.querySelector("#base-name"),
  baseDetails: document.querySelector("#base-details"),
  outsiderNumber: document.querySelector("#outsider-number"),
  outsiderName: document.querySelector("#outsider-name"),
  outsiderDetails: document.querySelector("#outsider-details"),
  comment: document.querySelector("#race-comment"),
  tierce: document.querySelector("#tierce-picks"),
  quarte: document.querySelector("#quarte-picks"),
  quinte: document.querySelector("#quinte-picks")
};

raceTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const race = raceData[tab.dataset.race];
    if (!race) return;

    raceTabs.forEach((item) => {
      const isSelected = item === tab;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-selected", String(isSelected));
    });

    raceFields.number.textContent = race.number;
    raceFields.category.textContent = race.category;
    raceFields.name.textContent = race.name;
    raceFields.time.textContent = race.time;
    raceFields.favoriteNumber.textContent = race.favorite[0];
    raceFields.favoriteName.textContent = race.favorite[1];
    raceFields.favoriteDetails.textContent = race.favorite[2];
    raceFields.baseNumber.textContent = race.base[0];
    raceFields.baseName.textContent = race.base[1];
    raceFields.baseDetails.textContent = race.base[2];
    raceFields.outsiderNumber.textContent = race.outsider[0];
    raceFields.outsiderName.textContent = race.outsider[1];
    raceFields.outsiderDetails.textContent = race.outsider[2];
    raceFields.comment.textContent = race.comment;
    raceFields.tierce.textContent = race.tierce || `${race.favorite[0]} - ${race.base[0]} - ${race.outsider[0]}`;
    raceFields.quarte.textContent = race.quarte || `${race.favorite[0]} - ${race.base[0]} - ${race.outsider[0]} - 4`;
    raceFields.quinte.textContent = race.quinte || `${race.favorite[0]} - ${race.base[0]} - ${race.outsider[0]} - 4 - 8`;
  });
});
