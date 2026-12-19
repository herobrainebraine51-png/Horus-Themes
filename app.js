
const categories = document.querySelectorAll(".categories button");
const items = document.querySelectorAll(".item");
const searchInput = document.querySelector(".search input");
const navButtons = document.querySelectorAll(".bottom-nav button");

const libraryData = [
  { name: "Neon Glass", type: "Icons", description: "120 icons" },
  { name: "Cosmic Vision", type: "Wallpapers", description: "4K" },
  { name: "Horus Core", type: "Themes", description: "Collection" }
];

let activeCategory = "Discover";

function updateLibrary() {
  const query = searchInput.value.toLowerCase();

  items.forEach((item, index) => {
    const data = libraryData[index];

    const matchesCategory =
      activeCategory === "Discover" ||
      data.type === activeCategory;

    const matchesSearch =
      data.name.toLowerCase().includes(query);

    item.style.display =
      matchesCategory && matchesSearch ? "" : "none";
  });
}

categories.forEach(button => {
  button.addEventListener("click", () => {
    categories.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    activeCategory = button.textContent.trim();

    updateLibrary();
  });
});

searchInput.addEventListener("input", updateLibrary);

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    navButtons.forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");

    const section = button.querySelector("small").textContent;

    if (section === "Home") {
      activeCategory = "Discover";
    } else if (section === "Explore") {
      activeCategory = "Icons";
    } else if (section === "Wallpapers") {
      activeCategory = "Wallpapers";
    } else {
      alert("Horus Themes Settings coming soon.");
      return;
    }

    categories.forEach(btn => {
      btn.classList.toggle(
        "active",
        btn.textContent.trim() === activeCategory
      );
    });

    updateLibrary();
  });
});

document.querySelector(".explore").addEventListener("click", () => {
  activeCategory = "Themes";

  categories.forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.textContent.trim() === "Themes"
    );
  });

  updateLibrary();
  document.querySelector(".section-title").scrollIntoView({
    behavior: "smooth"
  });
});

updateLibrary();
