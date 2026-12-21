const profileStorageKey = "refri-plus-company-profile";
const budgetHistoryStorageKey = "refri-plus-budget-history";
const profileForm = document.getElementById("profile-form");
const profileStatus = document.getElementById("save-status");
const profileFields = {
  name: document.getElementById("company-name"),
  phone: document.getElementById("company-phone"),
  email: document.getElementById("company-email"),
  address: document.getElementById("company-address"),
  laborPercentage: document.getElementById("labor-percentage")
};

function setProfileStatus(message, isError = false) {
  profileStatus.textContent = message;
  profileStatus.dataset.error = String(isError);
}

function showProfile(profile) {
  Object.entries(profileFields).forEach(([key, field]) => {
    field.value = typeof profile[key] === "string"
      ? profile[key]
      : key === "laborPercentage"
        ? "0"
        : "";
  });
}

function loadProfile() {
  let storedProfile;
  try {
    storedProfile = localStorage.getItem(profileStorageKey);
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    setProfileStatus("No se pudo acceder al almacenamiento de este navegador.", true);
    showProfile({ name: "Refri-Plus" });
    return;
  }
  if (!storedProfile) {
    showProfile({ name: "Refri-Plus" });
    setProfileStatus("Completá los datos y guardalos para usarlos en tus presupuestos.");
    return;
  }

  let profile;
  try {
    profile = JSON.parse(storedProfile);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    setProfileStatus("Los datos guardados no se pudieron leer. Completá el formulario y guardalo nuevamente.", true);
    showProfile({ name: "Refri-Plus" });
    return;
  }
  if (!profile || typeof profile !== "object" || Array.isArray(profile)) {
    setProfileStatus("Los datos guardados no son válidos. Completá el formulario y guardalo nuevamente.", true);
    showProfile({ name: "Refri-Plus" });
    return;
  }
  showProfile(profile);
  setProfileStatus("Tus datos están guardados en este navegador.");
}

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!profileForm.reportValidity()) return;

  const profile = Object.fromEntries(
    Object.entries(profileFields).map(([key, field]) => [key, field.value.trim()])
  );
  profile.laborPercentage = String(Number(profile.laborPercentage));
  try {
    localStorage.setItem(profileStorageKey, JSON.stringify(profile));
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    setProfileStatus("No se pudieron guardar los datos. Revisá el almacenamiento del navegador.", true);
    return;
  }
  setProfileStatus("Datos guardados. Se completarán en tus próximos presupuestos.");
});

const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  const isDark = document.body.dataset.theme === "dark";
  document.body.dataset.theme = isDark ? "light" : "dark";
  themeToggle.setAttribute("aria-pressed", String(!isDark));
  themeToggle.setAttribute("aria-label", `Cambiar a modo ${isDark ? "oscuro" : "claro"}`);
  document.getElementById("theme-label").textContent = isDark ? "Modo oscuro" : "Modo claro";
  document.getElementById("theme-icon").textContent = isDark ? "☾" : "☼";
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#edf4f9" : "#071624";
});

loadProfile();

const budgetHistory = document.getElementById("budget-history");

function formatHistoryDate(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "Fecha no disponible";
  return new Intl.DateTimeFormat("es-AR", {
    dateStyle: "short",
    timeStyle: "medium"
  }).format(date);
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function renderBudgetHistory() {
  let history = [];
  try {
    const storedHistory = localStorage.getItem(budgetHistoryStorageKey);
    if (storedHistory) {
      const parsedHistory = JSON.parse(storedHistory);
      if (Array.isArray(parsedHistory)) history = parsedHistory;
    }
  } catch (error) {
    if (!(error instanceof SyntaxError) && !(error instanceof DOMException)) throw error;
  }

  if (history.length === 0) {
    budgetHistory.innerHTML = '<p class="history-empty">Todavía no generaste presupuestos.</p>';
    return;
  }

  budgetHistory.innerHTML = `
    <div class="history-table" role="table" aria-label="Historial de presupuestos">
      <div class="history-row history-table-head" role="row">
        <span role="columnheader">Presupuesto</span>
        <span role="columnheader">Cliente / trabajo</span>
        <span role="columnheader">Fecha y hora</span>
      </div>
      ${history.map((entry) => {
        const quoteNumber = typeof entry.quoteNumber === "string" ? entry.quoteNumber : "";
        const customerName = typeof entry.customerName === "string" ? entry.customerName : "";
        const customerCompany = typeof entry.customerCompany === "string" ? entry.customerCompany : "";
        const jobTitle = typeof entry.jobTitle === "string" ? entry.jobTitle : "";
        const customer = [customerName, customerCompany].filter(Boolean).join(" · ") || "Cliente sin nombre";
        const details = [customer, jobTitle].filter(Boolean).join(" — ");
        return `
          <div class="history-row" role="row">
            <strong role="cell">${escapeHtml(quoteNumber || "Sin número")}</strong>
            <span role="cell">${escapeHtml(details)}</span>
            <time role="cell">${escapeHtml(formatHistoryDate(entry.createdAt))}</time>
          </div>`;
      }).join("")}
    </div>`;
}

renderBudgetHistory();
