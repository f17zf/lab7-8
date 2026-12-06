// my cafe heading
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Fatemah’s Campus Cafe";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// hide the note or bring it back
noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");

  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", !isHidden);
});

const themeBtn = document.querySelector("#themeBtn");

// switch between light + dark
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";

  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

// figures out the price label
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  }

  return "$" + price;
}

// makes a card for each item
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body d-flex flex-column">
          <h2 class="card-title">${item.title}</h2>
          <p>${item.category} · ${priceLabel(item.price)}</p>
          <button type="button"
            class="btn-solid theme-primary mt-auto save-btn"
            data-id="${item.id}"
            aria-pressed="false">
            Save
          </button>
        </div>
      </div>
    </div>
  `;
}

const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");

const savedIds = [];
const savedCount = document.querySelector("#savedCount");

// save an item or undo it
tourList.addEventListener("click", event => {
  const btn = event.target.closest(".save-btn");

  if (!btn) {
    return;
  }

  const id = Number(btn.dataset.id);
  const isSaved = btn.classList.toggle("is-saved");

  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", isSaved);

  if (isSaved) {
    savedIds.push(id);
  } else {
    savedIds.splice(savedIds.indexOf(id), 1);
  }

  savedCount.textContent = savedIds.length;
});