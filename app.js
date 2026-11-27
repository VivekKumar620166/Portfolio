const PROJECTS = [
  {
    domain: "Domain 1 / Fintech",
    title: "PulseTrade",
    stackKey: "android",
    summary: "Biometric session gate, EncryptedSharedPreferences token store, and Compose Canvas candlestick/order-book terminal.",
    tech: "Kotlin, Jetpack Compose, Hilt, Coroutines, Security Crypto"
  },
  {
    domain: "Domain 2 / Automotive & EV",
    title: "AutoDiag-OBD2",
    stackKey: "android",
    summary: "Foreground ELM327 hex telemetry pipeline with dual radial Canvas gauges and O(1) SAE J2012 DTC decoding.",
    tech: "Kotlin, Compose Canvas, Room, Bluetooth SPP Strategy"
  },
  {
    domain: "Domain 3 / Mobility",
    title: "RideFlow-Mobility",
    stackKey: "flutter",
    summary: "Melos monorepo unifying rider and driver apps, OSRM routing fallback, and velocity-spike LocationGuard.",
    tech: "Flutter, Melos, BLoC, Shared Core Packages"
  },
  {
    domain: "Domain 3 & 4 / Quick-Commerce B2B",
    title: "MarketPulse-Store",
    stackKey: "flutter",
    summary: "Single-flight Completer 401 refresh lock, Stale-While-Revalidate cache, 400ms debounced catalog search, and RFQ workflow.",
    tech: "Flutter, BLoC, Dio, Equatable, SWR Cache"
  },
  {
    domain: "Domain 4 / Enterprise SaaS",
    title: "FieldSync-CRM",
    stackKey: "android",
    summary: "Multi-module (:core:model, :core:sync, :app) transactional outbox backed by Room, HiltWorker, Chucker, and LeakCanary.",
    tech: "Kotlin Multi-Module, Room, WorkManager, Hilt"
  },
  {
    domain: "Domain 5 / AgriTech AI",
    title: "KisanMitra-AI",
    stackKey: "flutter",
    summary: "Offline-first field advisory outbox, structured crop diagnostic gateway, deterministic NPK calculator, and EN/HI/PA localization.",
    tech: "Flutter, BLoC, Gemini Gateway, Offline Outbox"
  }
];

const grid = document.getElementById("project-grid");
const buttons = document.querySelectorAll(".filter-btn");

function render(filterKey) {
  const items = filterKey === "all" ? PROJECTS : PROJECTS.filter((p) => p.stackKey === filterKey);
  grid.innerHTML = items.map((item) => `
    <article class="card">
      <span class="card-tag">${item.domain}</span>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <p class="card-stack">${item.tech}</p>
    </article>
  `).join("");
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    render(btn.dataset.filter);
  });
});

render("all");
