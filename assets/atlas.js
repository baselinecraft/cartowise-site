/* Cartowise Interactive World Mastery Atlas Preview */
(() => {
  const STATUS_LABELS = {
    mastered: "Mastered",
    familiar: "Familiar",
    learning: "Learning",
    "needs-review": "Needs Review",
    unseen: "Unseen",
  };

  const mapEl = document.getElementById("atlas-map");
  if (!mapEl) return;

  const countries = Array.from(mapEl.querySelectorAll(".atlas-country"));
  const pinEl = document.getElementById("atlas-capital-pin");
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const quickPickButtons = Array.from(document.querySelectorAll("[data-pick]"));

  const detailName = document.getElementById("atlas-detail-name");
  const detailCapital = document.getElementById("atlas-detail-capital");
  const detailAnchor = document.getElementById("atlas-detail-anchor");
  const detailBadge = document.getElementById("atlas-detail-badge");

  // Compute exact per-status counts directly from rendered paths
  const counts = {
    all: countries.length,
    mastered: 0,
    familiar: 0,
    learning: 0,
    "needs-review": 0,
    unseen: 0,
  };
  for (const el of countries) {
    const status = el.dataset.status || "unseen";
    if (status in counts) counts[status] += 1;
  }
  for (const btn of filterButtons) {
    const key = btn.dataset.filter;
    const countEl = btn.querySelector(".filter-count");
    if (countEl && key in counts) {
      countEl.textContent = String(counts[key]);
    }
  }

  let selectedEl = mapEl.querySelector(".atlas-country.is-selected") || countries[0] || null;
  let activeFilter = "all";

  function selectCountry(el) {
    if (!el) return;
    if (selectedEl) {
      selectedEl.classList.remove("is-selected");
    }
    selectedEl = el;
    el.classList.add("is-selected");

    const id = el.dataset.id || "";
    const name = el.dataset.name || "Unknown";
    const capital = el.dataset.capital || "";
    const anchor = el.dataset.anchor || "";
    const status = el.dataset.status || "unseen";
    const cx = el.dataset.cx || "500";
    const cy = el.dataset.cy || "200";

    if (pinEl) {
      pinEl.setAttribute("transform", `translate(${cx},${cy})`);
    }
    if (detailName) detailName.textContent = name;
    if (detailCapital) {
      detailCapital.textContent = capital ? `Capital: ${capital}` : "No capital";
    }
    if (detailAnchor) detailAnchor.textContent = anchor;
    if (detailBadge) {
      detailBadge.dataset.status = status;
      detailBadge.textContent = STATUS_LABELS[status] || status;
    }

    for (const btn of quickPickButtons) {
      btn.setAttribute("aria-pressed", btn.dataset.pick === id ? "true" : "false");
    }
  }

  function applyFilter(filterKey) {
    activeFilter = filterKey;
    for (const btn of filterButtons) {
      btn.setAttribute("aria-pressed", btn.dataset.filter === filterKey ? "true" : "false");
    }
    for (const el of countries) {
      const matches = filterKey === "all" || el.dataset.status === filterKey;
      el.classList.toggle("is-dimmed", !matches);
    }
  }

  for (const el of countries) {
    el.addEventListener("click", () => selectCountry(el));
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectCountry(el);
      }
    });
  }

  for (const btn of filterButtons) {
    btn.addEventListener("click", () => {
      const key = btn.dataset.filter || "all";
      applyFilter(key === activeFilter && key !== "all" ? "all" : key);
    });
  }

  for (const btn of quickPickButtons) {
    btn.addEventListener("click", () => {
      const id = btn.dataset.pick;
      const target = countries.find((el) => el.dataset.id === id);
      if (target) {
        if (activeFilter !== "all" && target.dataset.status !== activeFilter) {
          applyFilter("all");
        }
        selectCountry(target);
      }
    });
  }

  if (selectedEl) {
    selectCountry(selectedEl);
  }
})();
