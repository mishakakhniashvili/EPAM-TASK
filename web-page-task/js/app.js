const books = [
  { id: 1, title: "1984", author: "George Orwell", year: 1949, genre: "classic", available: true, description: "Dystopian novel about surveillance and control." },
  { id: 2, title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, genre: "fantasy", available: false, description: "A fantasy adventure that leads into The Lord of the Rings." },
  { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, genre: "classic", available: true, description: "A novel about justice and morality in the American South." },
  { id: 4, title: "A Brief History of Time", author: "Stephen Hawking", year: 1988, genre: "science", available: true, description: "Popular science book about cosmology." },
  { id: 5, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, genre: "fiction", available: false, description: "A story of wealth, dreams, and tragedy in the 1920s." }
];

const el = {
  list: document.getElementById("bookList"),
  search: document.getElementById("searchInput"),
  genre: document.getElementById("genreSelect"),
  sort: document.getElementById("sortSelect"),
  availableOnly: document.getElementById("availableOnly"),
  reset: document.getElementById("resetBtn"),
  count: document.getElementById("resultCount"),
  year: document.getElementById("year")
};

let state = {
  q: "",
  genre: "all",
  sort: "title_asc",
  availableOnly: false
};

function matchesSearch(book) {
  const q = state.q;
  if (!q) return true;
  return (
    book.title.toLowerCase().includes(q) ||
    book.author.toLowerCase().includes(q)
  );
}

function matchesFilters(book) {
  if (state.genre !== "all" && book.genre !== state.genre) return false;
  if (state.availableOnly && !book.available) return false;
  return true;
}

function sortBooks(arr) {
  const [key, dir] = state.sort.split("_");
  const mul = dir === "asc" ? 1 : -1;

  return [...arr].sort((a, b) => {
    if (key === "year") return (a.year - b.year) * mul;
    return a.title.localeCompare(b.title) * mul;
  });
}

function availabilityBadge(book) {
  return book.available
    ? `<span class="badge badge--ok">Available</span>`
    : `<span class="badge badge--bad">Not available</span>`;
}

function render() {
  const filtered = books
    .filter(matchesSearch)
    .filter(matchesFilters);

  const sorted = sortBooks(filtered);

  el.count.textContent = String(sorted.length);
  el.list.innerHTML = "";

  if (sorted.length === 0) {
    el.list.innerHTML = `<article class="card"><p class="card__sub">No books found.</p></article>`;
    return;
  }

  for (const b of sorted) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card__top">
        <div>
          <h3 class="card__title">${b.title}</h3>
          <p class="card__sub">${b.author} · ${b.year} · ${b.genre}</p>
        </div>
        <div>${availabilityBadge(b)}</div>
      </div>

      <div class="card__actions">
        <button class="btn btn--ghost" type="button" data-details="${b.id}">
          Details
        </button>
      </div>

      <div class="details" id="details-${b.id}">
        ${b.description}
      </div>
    `;
    el.list.appendChild(card);
  }
}

function resetAll() {
  state = { q: "", genre: "all", sort: "title_asc", availableOnly: false };
  el.search.value = "";
  el.genre.value = "all";
  el.sort.value = "title_asc";
  el.availableOnly.checked = false;
  render();
}

/* Events that affect functionality */
el.search.addEventListener("input", (e) => {
  state.q = e.target.value.trim().toLowerCase();
  render();
});

el.genre.addEventListener("change", (e) => {
  state.genre = e.target.value;
  render();
});

el.sort.addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

el.availableOnly.addEventListener("change", (e) => {
  state.availableOnly = e.target.checked;
  render();
});

el.reset.addEventListener("click", resetAll);

el.list.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-details]");
  if (!btn) return;

  const id = btn.dataset.details;
  const box = document.getElementById(`details-${id}`);
  if (!box) return;

  box.classList.toggle("details--open");
});

el.year.textContent = String(new Date().getFullYear());
render();
