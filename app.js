
console.log("Пара 1: витрина загружена");

// ===== Модель данных =====
const products = [
  {
    id: 1,
    category: "Периферия",
    title: "Механическая клавиатура",
    description: "Компактная модель 75% с тактильными переключателями.",
    price: 5900,
    inStock: true,
  },
  {
    id: 2,
    category: "Периферия",
    title: "Беспроводная мышь",
    description: "Лёгкая модель с оптическим сенсором и долгим временем работы от батареи.",
    price: 2400,
    inStock: true,
  },
  {
    id: 3,
    category: "Мониторы",
    title: "Монитор 27\" IPS",
    description: "Разрешение 2560×1440, частота 144 Гц, широкие углы обзора.",
    price: 24900,
    inStock: true,
  },
  {
    id: 4,
    category: "Аудио",
    title: "Студийные наушники",
    description: "Открытые мониторные наушники для сведения и мастеринга.",
    price: 12500,
    inStock: false,
  },
];

// ===== DOM =====
const catalogGrid = document.querySelector(".catalog-grid");
const searchInput = document.querySelector("#catalog-search");
const categorySelect = document.querySelector("#catalog-category");
const resetButton = document.querySelector("#catalog-reset");
const emptyMessage = document.querySelector("#catalog-empty");

// ===== Сборка одной карточки =====
function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const categoryEl = document.createElement("span");
  categoryEl.className = "product-category";
  categoryEl.textContent = product.category;

  const titleEl = document.createElement("h2");
  titleEl.className = "product-title";
  titleEl.textContent = product.title;

  const descEl = document.createElement("p");
  descEl.className = "product-desc";
  descEl.textContent = product.description;

  const priceEl = document.createElement("p");
  priceEl.className = "product-price";
  priceEl.textContent = product.price.toLocaleString("ru-RU") + " ₽";

  const statusEl = document.createElement("p");
  statusEl.className = "product-status";
  if (product.inStock) {
    statusEl.classList.add("is-available");
    statusEl.textContent = "В наличии";
  } else {
    statusEl.classList.add("is-out");
    statusEl.textContent = "Нет в наличии";
  }

  const btnEl = document.createElement("button");
  btnEl.className = "product-btn";
  btnEl.type = "button";
  if (product.inStock) {
    btnEl.textContent = "В корзину";
  } else {
    btnEl.textContent = "Нет в наличии";
    btnEl.disabled = true;
  }

  card.append(categoryEl, titleEl, descEl, priceEl, statusEl, btnEl);
  return card;
}

// ===== Отрисовка каталога =====
function renderCatalog(items, container) {
  if (!container) return;
  container.innerHTML = "";
  items.forEach(function (item) {
    container.append(createProductCard(item));
  });
}

// ===== Фильтрация по категории и названию =====
function filterProducts(items, query, category) {
  const normalizedQuery = query.trim().toLowerCase();
  return items.filter((product) => {
    // Проверка категории: "Все категории" (пустая строка) пропускает всё
    const matchesCategory = !category || product.category === category;
    // Проверка названия: пустой запрос пропускает всё
    const matchesQuery =
      !normalizedQuery ||
      product.title.toLowerCase().includes(normalizedQuery);
    // Товар остаётся, если выполнены оба условия
    return matchesCategory && matchesQuery;
  });
}

// ===== Обновление каталога с учётом фильтров =====
function updateCatalog() {
  const items = filterProducts(products, searchInput.value, categorySelect.value);
  renderCatalog(items, catalogGrid);
  // Показываем/скрываем сообщение о пустом результате
  emptyMessage.hidden = items.length > 0;
}

// ===== Обработчики событий =====
searchInput.addEventListener("input", updateCatalog);
categorySelect.addEventListener("change", updateCatalog);
resetButton.addEventListener("click", () => {
  searchInput.value = "";
  categorySelect.value = "";
  updateCatalog();
});

// Первый рендер
updateCatalog();

console.log("Пара 3: поиск и фильтрация загружены");