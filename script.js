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
  1: { number: "C1", category: "PMU Mali", name: "R1C1", time: "15:10" },
  2: { number: "C2", category: "PMU Mali", name: "R1C2", time: "15:45" },
  3: { number: "C3", category: "PMU Mali", name: "R1C3", time: "16:20" },
  4: { number: "C4", category: "PMU Mali", name: "R1C4", time: "16:55" },
  5: { number: "C5", category: "PMU Mali", name: "R1C5", time: "17:30" },
  6: { number: "C6", category: "PMU Mali", name: "R1C6", time: "18:05" },
  7: { number: "C7", category: "PMU Mali", name: "R1C7", time: "18:40" },
  8: { number: "C8", category: "PMU Mali", name: "R1C8", time: "19:15" }
};

const raceTabs = document.querySelectorAll(".race-tab");
const raceFields = {
  number: document.querySelector("#race-number"),
  category: document.querySelector("#race-category"),
  name: document.querySelector("#race-name"),
  time: document.querySelector("#race-time")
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
  });
});
