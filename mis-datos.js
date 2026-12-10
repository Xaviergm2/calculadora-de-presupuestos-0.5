const profileStorageKey = "refri-plus-company-profile";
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
