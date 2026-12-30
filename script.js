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
    comment: "Le parcours longue distance mettra en valeur sa tenue et ses derniers mètres."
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
  comment: document.querySelector("#race-comment")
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
  });
});
