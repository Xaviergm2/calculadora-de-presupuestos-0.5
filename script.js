const itemRows = document.getElementById("item-rows");
const previewItems = document.getElementById("preview-items");
const currencySelect = document.getElementById("currency");
const equipmentChoice = document.getElementById("equipment-choice");
const equipmentPriceTable = document.getElementById("equipment-price-table");
const catalogStatus = document.getElementById("catalog-status");
const extraChoice = document.getElementById("extra-choice");
const extraSearch = document.getElementById("extra-search");
const extrasStatus = document.getElementById("extras-status");
const otherWorkChoice = document.getElementById("other-work-choice");
const otherWorkSearch = document.getElementById("other-work-search");
const otherWorkStatus = document.getElementById("other-work-status");
const installationNotesStart = "--- DETALLE DEL SERVICIO DE INSTALACIÓN ---";
const installationNotesBlock = `${installationNotesStart}
INCLUYE:
colocación de unidad interior y exterior, hasta 3 metros de cañería de cobre con aislamiento, ménsulas y kit de tornillos, cable de interconexión, manguera de desagüe, prueba de vacío y de funcionamiento.

NO INCLUYE:
metro extra de cañería, trabajo en altura (silleta, andamio o grúa), unidad interior en taparrollos, pared de más de 30 cm, perforación de pared de hormigón, línea eléctrica exclusiva, térmica o disyuntor, ménsulas reforzadas o soporte especial y canaleta para cañería exterior.`;
const materialChoice = document.getElementById("material-choice");
const materialSearch = document.getElementById("material-search");
const materialQuantity = document.getElementById("material-quantity");
const materialStatus = document.getElementById("material-status");
const addMaterialButton = document.getElementById("add-material");
const catalogStorageKey = "refri-plus-equipment-prices";
const quoteCountersStorageKey = "refri-plus-yearly-quote-counters";
const budgetHistoryStorageKey = "refri-plus-budget-history";
const companyProfileStorageKey = "refri-plus-company-profile";
const companyProfileStatus = document.getElementById("company-profile-status");
const warrantyOptions = document.querySelectorAll('input[name="warranty-plan"]');
const warrantyStatus = document.getElementById("warranty-status");
const warrantyExtensionPrice = document.getElementById("warranty-extension-price");
const warrantyUpsell = document.getElementById("preview-warranty-upsell");
const warrantyExtensionPercentage = 10;
const pdfShareButtons = [
  document.getElementById("share-pdf-button"),
  document.getElementById("share-pdf-button-bottom")
];
const pdfStatus = document.getElementById("pdf-status");
const pdfShareFallback = document.getElementById("pdf-share-fallback");
const pdfDownloadLink = document.getElementById("download-pdf-link");
const whatsappPdfLink = document.getElementById("whatsapp-pdf-link");
const additionalMaterialStatus = document.getElementById("additional-material-status");
const fixedEquipmentPrice = 97500;
const fixedColdRoomPrice = 195400;
const fixedColdRoomHighPrice = 293100;
const pipePricePerMeter = 47190;
const choiceSearchInputs = new WeakMap();
const choiceOptionCache = new WeakMap();
const filteringChoiceOptions = new WeakSet();
const defaultEquipmentPrices = {
  "3499": 240000,
  "5499": 270000,
  "6299": 320000,
  "7999": 345000,
  "8999": 450000
};
const equipmentTiers = [
  { id: "3499", label: "Hasta 3.499 frigorías" },
  { id: "5499", label: "3.500 a 5.499 frigorías" },
  { id: "6299", label: "5.500 a 6.299 frigorías" },
  { id: "7999", label: "6.300 a 7.999 frigorías" },
  { id: "8999", label: "8.000 a 8.999 frigorías" }
];
const refrigeratorTiers = [
  { id: "domestic", label: "Heladera doméstica" },
  { id: "commercial", label: "Heladera comercial" },
  { id: "industrial", label: "Heladera industrial" }
];
const coldRoomTiers = [
  { id: "cold-room-up-to-2hp", label: "Hasta 2 HP" },
  { id: "cold-room-25-under-4hp", label: "Entre 2.5 y menos de 4 HP" },
  { id: "cold-room-4hp-and-up", label: "4 HP o más" }
];
const extraOptions = [
  { id: "height-work", label: "Trabajo en altura (silleta, andamio o grúa)", price: 198400 },
  { id: "indoor-unit-valance", label: "Unidad interior en taparrollos", price: 98700 },
  { id: "thick-wall", label: "Pared de más de 30 cm", price: 16335 },
  { id: "concrete-drilling", label: "Perforación de pared de hormigón", price: 98700 },
  { id: "dedicated-electrical-line", label: "Línea eléctrica exclusiva", price: 98700 },
  { id: "breaker-or-differential", label: "Térmica o disyuntor", price: 98700 },
  { id: "external-pipe-duct", label: "Canaleta para la cañería exterior", price: 36300 },
  { id: "additional-refrigerant", label: "Gas adicional por tramo largo", price: 50000 },
  { id: "old-unit-removal", label: "Retiro del equipo viejo", price: 98700 },
  { id: "crimped-unit-repair", label: "Reparacion de equipo con fuga de refrigerante", price: 148700 },
  { id: "private-technical-visit", label: "Visita técnica privada", price: 98700 },
  { id: "out-of-zone-travel", label: "Viático fuera de zona", price: 30000 }
];
const otherWorkOptions = [
  { id: "relocation", label: "Desinstalar y reinstalar (mudanza del equipo)", price: 198400 },
  { id: "preinstallation", label: "Preinstalación (cañerías, cable y caja embutidos)", price: 190000 },
  { id: "split-mount-over-preinstallation", label: "Montaje del split sobre preinstalación", price: 190000 },
  { id: "cleaning-with-removal", label: "Limpieza con desinstalación", price: 198400 },
  { id: "unit-removal", label: "Desinstalación del equipo", price: 98700 },
  { id: "cleaning-maintenance", label: "Limpieza y mantenimiento", price: 98700 },
  { id: "system-decontamination-r141-refrigerator", label: "Descontaminación de sistema con R141 (heladera)", price: 98700 },
  { id: "complete-refrigeration-service", label: "Desinstalación, limpieza, mantenimiento, descontaminación, presurización, vacío, carga de refrigerante e instalación", price: 395400 },
  { id: "leak-detection-repair-gas", label: "Detección y reparación de fugas, con carga de refrigerante", price: 148700 },
  { id: "gas-recharge", label: "Carga de refrigerante", price: 59000 },
  { id: "capacitor-replacement", label: "Cambio de capacitor", price: 98700 },
  { id: "fan-motor-replacement", label: "Recambio de forzador", price: 151700 },
  { id: "gasket-replacement", label: "Cambio de burlete", price: 98700 },
  { id: "control-board-replacement", label: "Cambio de plaqueta electrónica", price: 176000 },
  { id: "technical-visit-diagnosis", label: "Visita técnica y diagnóstico", price: 98700 }
];
const materialOptions = [
  { id: "common-insulator-installation", label: "Colocación de aislante común", price: 20000 },
  { id: "kingflex-insulator-installation", label: "Colocación de aislante kingflex", price: 80000 },
  { id: "round-sheathed-cable-per-meter", label: "Cable envainado redondo X metro", price: 5000 },
  { id: "digital-room-thermostat-2-stage-aa", label: "Termostato de ambiente digital AA 2 etapas", price: 115000 },
  { id: "runway-programmable-thermostat", label: "Termostato programable de runway", price: 160000 },
  { id: "air-conditioning-filter", label: "Filtro de aire acondicionado", price: 40000 },
  { id: "r141", label: "R141", price: 70000 },
  { id: "motor-de-fun", label: "Motor de fun", price: 52000 },
  { id: "motor-forzador", label: "Motor/forzador", price: 53000 },
  { id: "commercial-refrigerator-gasket", label: "Burlete de heladera comercial", price: 19900 },
  { id: "domestic-refrigerator-gasket", label: "Burlete de heladera doméstica", price: 19900 },
  { id: "no-frost-refrigerator-gasket", label: "Burlete de heladeras no frost", price: 19900 },
  { id: "screws", label: "Tornillos", price: 1000 },
  { id: "insulating-tape", label: "Cinta aisladora", price: 5000 },
  { id: "thermal-breaker-box", label: "Caja de térmica", price: 5500 },
  { id: "differential-breaker-box", label: "Caja de disyuntor", price: 11000 },
  { id: "weatherproof-box", label: "Cajas estancas", price: 17000 },
  { id: "small-weatherproof-box", label: "Caja estanca chica", price: 6000 },
  { id: "recessed-light", label: "Ojo de buey", price: 12000 },
  { id: "tpr-cable-per-meter", label: "Cable TPR por metro", price: 8000 },
  { id: "screw-and-wall-plug", label: "Tornillos con tarugo", price: 1000 },
  { id: "screw-with-bracket", label: "Tornillo para mensula", price: 2000 },
  { id: "conduit-channel", label: "Caño canal", price: 27000 },
  { id: "cable-channel", label: "Cable canal", price: 8000 },
  { id: "universal-board-08", label: "Placa universal 08", price: 35900 },
  { id: "large-universal-board", label: "Placa universal grande", price: 68000 }
];
const fields = {
  customerName: document.getElementById("customer-name"),
  customerCompany: document.getElementById("customer-company"),
  customerContact: document.getElementById("customer-contact"),
  serviceAddress: document.getElementById("service-address"),
  jobTitle: document.getElementById("job-title"),
  quoteNumber: document.getElementById("quote-number"),
  quoteDate: document.getElementById("quote-date"),
  quoteValidity: document.getElementById("quote-validity"),
  discount: document.getElementById("discount"),
  tax: document.getElementById("tax"),
  notes: document.getElementById("notes"),
  terms: document.getElementById("terms")
};
let companyProfile = { name: "Refri-Plus", phone: "", email: "", address: "" };
let generatedPdfUrl = "";
let currentQuoteFinalized = false;

function setCompanyProfileStatus(message, isError = false) {
  companyProfileStatus.textContent = message;
  companyProfileStatus.dataset.error = String(isError);
}

function loadCompanyProfile() {
  let storedProfile;
  try {
    storedProfile = localStorage.getItem(companyProfileStorageKey);
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    setCompanyProfileStatus("No se pudo acceder a los datos guardados. Revisá el almacenamiento del navegador.", true);
    return { name: "Refri-Plus", phone: "", email: "", address: "", laborPercentage: 0 };
  }
  if (!storedProfile) {
    setCompanyProfileStatus("Todavía no guardaste los datos de tu empresa. Completalos en Mis datos.");
    return { name: "Refri-Plus", phone: "", email: "", address: "", laborPercentage: 0 };
  }

  let savedProfile;
  try {
    savedProfile = JSON.parse(storedProfile);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    setCompanyProfileStatus("Los datos guardados no se pudieron leer. Volvé a guardarlos desde Mis datos.", true);
    return { name: "Refri-Plus", phone: "", email: "", address: "", laborPercentage: 0 };
  }
  if (!savedProfile || typeof savedProfile !== "object" || Array.isArray(savedProfile)) {
    setCompanyProfileStatus("Los datos guardados no son válidos. Volvé a guardarlos desde Mis datos.", true);
    return { name: "Refri-Plus", phone: "", email: "", address: "", laborPercentage: 0 };
  }

  const savedLaborPercentage = savedProfile.laborPercentage === undefined
    ? 0
    : Number(savedProfile.laborPercentage);
  const laborPercentageIsValid = Number.isFinite(savedLaborPercentage)
    && savedLaborPercentage >= 0
    && savedLaborPercentage <= 100;
  const profile = {
    name: typeof savedProfile.name === "string" ? savedProfile.name.trim() : "",
    phone: typeof savedProfile.phone === "string" ? savedProfile.phone.trim() : "",
    email: typeof savedProfile.email === "string" ? savedProfile.email.trim() : "",
    address: typeof savedProfile.address === "string" ? savedProfile.address.trim() : "",
    laborPercentage: laborPercentageIsValid ? savedLaborPercentage : 0
  };
  profile.name = profile.name || "Refri-Plus";
  setCompanyProfileStatus(
    laborPercentageIsValid
      ? "Los datos de tu empresa se completan desde Mis datos."
      : "El porcentaje de mano de obra guardado no es válido. Corregilo desde Mis datos.",
    !laborPercentageIsValid
  );
  return profile;
}

function setCatalogStatus(message, isError = false) {
  catalogStatus.textContent = message;
  catalogStatus.dataset.error = String(isError);
}

function setExtrasStatus(message, isError = false) {
  extrasStatus.textContent = message;
  extrasStatus.dataset.error = String(isError);
}

function setOtherWorkStatus(message, isError = false) {
  otherWorkStatus.textContent = message;
  otherWorkStatus.dataset.error = String(isError);
}

function normalizeChoiceText(value) {
  return value.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/(\d)\.(?=\d{3}(?:\D|$))/g, "$1")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function updateChoicePickerLabel(select) {
  const picker = select.closest(".choice-picker");
  const currentLabel = picker.querySelector(".choice-picker-current");
  const selectedOption = select.selectedOptions[0];
  if (selectedOption) currentLabel.textContent = selectedOption.textContent.replace(/\s+—\s+.*$/, "");
}

function sortOptionsByPrice(options, getPrice) {
  return [...options].sort((first, second) =>
    (Number(getPrice(second)) || 0) - (Number(getPrice(first)) || 0)
  );
}

function renderChoicePickerOptions(select) {
  const picker = select.closest(".choice-picker");
  const optionsContainer = picker.querySelector(".choice-picker-options");
  optionsContainer.replaceChildren();
  const options = Array.from(select.options).filter((option) => !option.disabled);

  if (options.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "choice-picker-empty";
    emptyMessage.textContent = choiceSearchInputs.get(select).value ? "Sin coincidencias." : "No hay opciones disponibles.";
    optionsContainer.appendChild(emptyMessage);
    return;
  }

  options.forEach((option) => {
    const optionButton = document.createElement("button");
    optionButton.className = "choice-picker-option";
    optionButton.type = "button";
    optionButton.setAttribute("role", "option");
    optionButton.setAttribute("aria-selected", String(option.value === select.value));
    optionButton.textContent = option.textContent;
    optionButton.addEventListener("click", () => {
      select.value = option.value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
    optionsContainer.appendChild(optionButton);
  });
}

function filterChoiceOptions(select) {
  const searchInput = choiceSearchInputs.get(select);
  const options = choiceOptionCache.get(select) || [];
  const searchTerms = normalizeChoiceText(searchInput.value).split(" ").filter(Boolean);
  const currentValue = select.value;
  const matchingOptions = options.filter((option) =>
    searchTerms.every((term) => normalizeChoiceText(option.textContent).includes(term))
  );

  select.replaceChildren();
  if (matchingOptions.length === 0) {
    const emptyOption = document.createElement("option");
    emptyOption.value = "";
    emptyOption.textContent = "Sin coincidencias";
    emptyOption.disabled = true;
    emptyOption.selected = true;
    select.appendChild(emptyOption);
  } else {
    matchingOptions.forEach((option) => select.appendChild(option.cloneNode(true)));
    const selectedOption = matchingOptions.find((option) => option.value === currentValue && !option.disabled)
      || matchingOptions.find((option) => !option.disabled)
      || matchingOptions[0];
    select.value = selectedOption.value;
  }

  updateChoicePickerLabel(select);
  renderChoicePickerOptions(select);
  if (select.value !== currentValue) {
    filteringChoiceOptions.add(select);
    try {
      select.dispatchEvent(new Event("change", { bubbles: true }));
    } finally {
      filteringChoiceOptions.delete(select);
    }
  }
}

function setupChoiceSearch(searchInput, select, statusElement) {
  const picker = select.closest(".choice-picker");
  const trigger = picker.querySelector(".choice-picker-trigger");
  const menu = picker.querySelector(".choice-picker-menu");
  choiceSearchInputs.set(select, searchInput);
  trigger.addEventListener("click", () => {
    if (menu.hidden) {
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      searchInput.focus();
    } else {
      closeChoicePicker(select);
    }
  });
  select.addEventListener("change", () => {
    updateChoicePickerLabel(select);
    renderChoicePickerOptions(select);
    if (filteringChoiceOptions.has(select)) return;
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    searchInput.value = "";
    filterChoiceOptions(select);
    trigger.focus();
  });
  searchInput.addEventListener("input", () => {
    filterChoiceOptions(select);
    if (select.value && statusElement.dataset.error === "true") {
      statusElement.textContent = "";
      statusElement.dataset.error = "false";
    }
  });
  picker.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || menu.hidden) return;
    closeChoicePicker(select);
    trigger.focus();
  });
  document.addEventListener("click", (event) => {
    if (!menu.hidden && !picker.contains(event.target)) closeChoicePicker(select);
  });
  renderChoicePickerOptions(select);
}

function refreshChoiceOptions(select) {
  choiceOptionCache.set(select, Array.from(select.options).map((option) => option.cloneNode(true)));
  filterChoiceOptions(select);
}

function closeChoicePicker(select) {
  const picker = select.closest(".choice-picker");
  const searchInput = choiceSearchInputs.get(select);
  const menu = picker.querySelector(".choice-picker-menu");
  const trigger = picker.querySelector(".choice-picker-trigger");
  menu.hidden = true;
  trigger.setAttribute("aria-expanded", "false");
  if (searchInput.value) {
    searchInput.value = "";
    filterChoiceOptions(select);
  }
}

function renderExtraOptions() {
  extraChoice.replaceChildren();
  sortOptionsByPrice(extraOptions, (extra) => extra.price).forEach((extra) => {
    const option = document.createElement("option");
    option.value = extra.id;
    option.textContent = `${extra.label} — ${formatMoney(extra.price, "ARS")}`;
    extraChoice.appendChild(option);
  });
  refreshChoiceOptions(extraChoice);
  updateExtraPriceHint();
}

function updateExtraPriceHint() {
  const extra = extraOptions.find((option) => option.id === extraChoice.value);
  document.getElementById("extra-price-hint").textContent = extra
    ? `Precio unitario: ${formatMoney(extra.price, "ARS")}`
    : "";
}

function renderOtherWorkOptions() {
  otherWorkChoice.replaceChildren();
  sortOptionsByPrice(otherWorkOptions, (work) => work.price).forEach((work) => {
    const option = document.createElement("option");
    option.value = work.id;
    option.textContent = `${work.label} — ${formatMoney(work.price, "ARS")}`;
    otherWorkChoice.appendChild(option);
  });
  refreshChoiceOptions(otherWorkChoice);
  updateOtherWorkPriceHint();
}

function updateOtherWorkPriceHint() {
  const work = otherWorkOptions.find((option) => option.id === otherWorkChoice.value);
  document.getElementById("other-work-price-hint").textContent = work
    ? work.id === "gas-recharge"
      ? `Precio por kilo: ${formatMoney(work.price, "ARS")}`
      : `Precio unitario: ${formatMoney(work.price, "ARS")}`
    : "";
  updateOtherWorkQuantityMode();
}

function updateOtherWorkQuantityMode() {
  const isGasRecharge = otherWorkChoice.value === "gas-recharge";
  const quantityLabel = document.getElementById("other-work-quantity-label");
  const quantityInput = document.getElementById("other-work-quantity");
  if (quantityLabel.firstChild) {
    quantityLabel.firstChild.textContent = isGasRecharge ? "KILOS de refrigerante" : "Cantidad";
  }
  quantityInput.min = isGasRecharge ? "0.1" : "1";
  quantityInput.step = isGasRecharge ? "any" : "1";
  if (isGasRecharge && (!quantityInput.value || Number(quantityInput.value) < 0.1)) {
    quantityInput.value = "1";
  }
}

function setMaterialStatus(message, isError = false) {
  materialStatus.textContent = message;
  materialStatus.dataset.error = String(isError);
}

function renderMaterialOptions() {
  const materialPickerTrigger = materialChoice.closest(".choice-picker").querySelector(".choice-picker-trigger");
  materialChoice.replaceChildren();
  if (materialOptions.length === 0) {
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "No hay materiales cargados";
    placeholder.disabled = true;
    placeholder.selected = true;
    materialChoice.appendChild(placeholder);
    refreshChoiceOptions(materialChoice);
    materialChoice.disabled = true;
    materialSearch.disabled = true;
    materialQuantity.disabled = true;
    addMaterialButton.disabled = true;
    document.getElementById("remove-material").disabled = true;
    materialPickerTrigger.disabled = true;
    document.getElementById("material-price-hint").textContent = "";
    setMaterialStatus("El catálogo está vacío por ahora; el selector se habilitará al cargar materiales.");
    return;
  }

  sortOptionsByPrice(materialOptions, (material) => material.price).forEach((material) => {
    const option = document.createElement("option");
    option.value = material.id;
    option.textContent = material.price === null
      ? `${material.label} — Precio pendiente`
      : `${material.label} — ${formatMoney(material.price, "ARS")}`;
    materialChoice.appendChild(option);
  });
  refreshChoiceOptions(materialChoice);
  materialChoice.disabled = false;
  materialSearch.disabled = false;
  materialQuantity.disabled = false;
  addMaterialButton.disabled = false;
  document.getElementById("remove-material").disabled = false;
  materialPickerTrigger.disabled = false;
  updateMaterialPriceHint();
  const pendingPrices = materialOptions.some((material) => material.price === null);
  setMaterialStatus(
    pendingPrices
      ? "Catálogo actualizado. Algunos materiales todavía tienen el precio pendiente."
      : "Materiales y precios cargados."
  );
}

function updateMaterialPriceHint() {
  const material = materialOptions.find((option) => option.id === materialChoice.value);
  const isR141 = material?.id === "r141";
  const quantityLabel = document.getElementById("material-quantity-label");
  if (quantityLabel.firstChild) {
    quantityLabel.firstChild.textContent = isR141 ? "Litros" : "Cantidad";
  }
  materialQuantity.min = isR141 ? "0.1" : "1";
  materialQuantity.step = isR141 ? "0.1" : "1";
  materialQuantity.placeholder = isR141 ? "Litros" : "";
  if (!isR141 && (!Number.isInteger(Number(materialQuantity.value)) || Number(materialQuantity.value) < 1)) {
    materialQuantity.value = "1";
  }
  addMaterialButton.disabled = !material;
  document.getElementById("material-price-hint").textContent = !material
    ? ""
    : material.price === null
      ? "Precio pendiente. Podés completarlo en la tabla del presupuesto."
      : `${isR141 ? "Precio por litro" : "Precio unitario"}: ${formatMoney(material.price, "ARS")}`;
}

function loadEquipmentPrices() {
  const prices = Object.fromEntries(equipmentTiers.map((tier) => [
    tier.id,
    defaultEquipmentPrices[tier.id] ? String(defaultEquipmentPrices[tier.id]) : ""
  ]));
  let storedPrices;
  try {
    storedPrices = localStorage.getItem(catalogStorageKey);
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    setCatalogStatus("El navegador no permite guardar precios en este archivo.", true);
    return prices;
  }
  if (!storedPrices) return prices;

  let savedPrices;
  try {
    savedPrices = JSON.parse(storedPrices);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    setCatalogStatus("La tabla guardada no se pudo leer. Ingresá los precios nuevamente.", true);
    return prices;
  }
  if (!savedPrices || typeof savedPrices !== "object" || Array.isArray(savedPrices)) {
    setCatalogStatus("La tabla guardada no es válida. Ingresá los precios nuevamente.", true);
    return prices;
  }

  equipmentTiers.forEach((tier) => {
    const price = Number(savedPrices[tier.id]);
    if (Number.isFinite(price) && price > 0) prices[tier.id] = String(price);
  });
  return prices;
}

let equipmentPrices = loadEquipmentPrices();

function renderEquipmentPriceTable() {
  equipmentPriceTable.replaceChildren();
  equipmentTiers.forEach((tier) => {
    const row = document.createElement("div");
    row.className = "catalog-row";
    const label = document.createElement("label");
    label.htmlFor = `equipment-price-${tier.id}`;
    label.textContent = tier.label;
    const input = document.createElement("input");
    input.id = `equipment-price-${tier.id}`;
    input.type = "number";
    input.min = "0";
    input.step = "1";
    input.inputMode = "decimal";
    input.placeholder = "Precio en ARS";
    input.value = equipmentPrices[tier.id];
    input.dataset.tier = tier.id;
    input.setAttribute("aria-label", `Precio en ARS: ${tier.label}`);
    row.append(label, input);
    equipmentPriceTable.appendChild(row);
  });
  updateEquipmentPriceHint();
}

function updateEquipmentPriceHint() {
  const tier = getEquipmentTier();
  const isRefrigerator = equipmentChoice.value === "heladera";
  const isAirConditioner = equipmentChoice.value === "aire-acondicionado";
  const isColdRoom = equipmentChoice.value === "camara-frio";
  if (!tier) {
    document.getElementById("equipment-price-hint").textContent = "Precio del equipo: seleccioná una capacidad.";
    return;
  }
  const price = isAirConditioner
    ? Number(equipmentPrices[tier.id])
    : isColdRoom
      ? (tier?.id === "cold-room-4hp-and-up" ? fixedColdRoomHighPrice : fixedColdRoomPrice)
      : fixedEquipmentPrice;
  const message = price > 0
    ? `${isAirConditioner || isColdRoom || isRefrigerator ? tier.label : "Precio base"}: ${formatMoney(price, "ARS")}`
    : "Precio del equipo: cargalo en la tabla de precios.";
  document.getElementById("equipment-price-hint").textContent = message;
}

function getEquipmentTier() {
  const tierId = equipmentChoice.value === "camara-frio"
    ? document.getElementById("cold-room-hp").value
    : document.getElementById("equipment-frigorias").value;
  const tiers = equipmentChoice.value === "camara-frio"
    ? coldRoomTiers
    : equipmentChoice.value === "heladera"
      ? refrigeratorTiers
      : equipmentTiers;
  return tiers.find((tier) => tier.id === tierId) || null;
}

function syncEquipmentCapacityOptions() {
  const capacitySelect = document.getElementById("equipment-frigorias");
  const capacityLabel = document.getElementById("equipment-capacity-label");
  const coldRoomField = document.getElementById("cold-room-hp-field");
  const capacityField = document.getElementById("equipment-capacity-field");
  const isColdRoom = equipmentChoice.value === "camara-frio";
  const isRefrigerator = equipmentChoice.value === "heladera";
  const tiers = isRefrigerator ? refrigeratorTiers : equipmentTiers;

  capacityLabel.textContent = isRefrigerator ? "Tipo de heladera" : "Frigorías";
  capacitySelect.replaceChildren(...tiers.map((tier) => {
    const option = document.createElement("option");
    option.value = tier.id;
    option.textContent = tier.label;
    return option;
  }));
  capacityField.hidden = isColdRoom;
  capacitySelect.disabled = isColdRoom;
  coldRoomField.hidden = !isColdRoom;
  document.getElementById("cold-room-hp").disabled = !isColdRoom;
  updateEquipmentPriceHint();
}

function saveEquipmentPrices() {
  try {
    localStorage.setItem(catalogStorageKey, JSON.stringify(equipmentPrices));
    setCatalogStatus("Precios guardados en este navegador.", false);
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    setCatalogStatus("No se pudieron guardar los precios. Revisá el almacenamiento del navegador.", true);
  }
}

function localDateValue() {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
}

function getQuoteCounters() {
  try {
    const counters = JSON.parse(localStorage.getItem(quoteCountersStorageKey) || "{}");
    return counters && typeof counters === "object" && !Array.isArray(counters) ? counters : {};
  } catch (error) {
    if (!(error instanceof SyntaxError) && !(error instanceof DOMException)) throw error;
    return {};
  }
}

function makeQuoteNumber(dateValue = localDateValue()) {
  const [year] = dateValue.split("-");
  const counters = getQuoteCounters();
  const sequence = (Number(counters[year]) || 0) + 1;
  return `${year}-${String(sequence).padStart(2, "0")}`;
}

function finalizeCurrentQuote() {
  if (currentQuoteFinalized) return;
  const dateValue = fields.quoteDate.value;
  const [year] = dateValue.split("-");
  const counters = getQuoteCounters();
  counters[year] = (Number(counters[year]) || 0) + 1;
  try {
    localStorage.setItem(quoteCountersStorageKey, JSON.stringify(counters));
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
  }
  const historyEntry = {
    quoteNumber: fields.quoteNumber.value.trim(),
    customerName: fields.customerName.value.trim(),
    customerCompany: fields.customerCompany.value.trim(),
    jobTitle: fields.jobTitle.value.trim(),
    createdAt: new Date().toISOString()
  };
  try {
    const storedHistory = localStorage.getItem(budgetHistoryStorageKey);
    let history = [];
    if (storedHistory) {
      const parsedHistory = JSON.parse(storedHistory);
      if (Array.isArray(parsedHistory)) history = parsedHistory;
    }
    history.unshift(historyEntry);
    localStorage.setItem(budgetHistoryStorageKey, JSON.stringify(history.slice(0, 200)));
  } catch (error) {
    if (!(error instanceof SyntaxError) && !(error instanceof DOMException)) throw error;
  }
  currentQuoteFinalized = true;
}

function addItemRow(description = "", quantity = "", unitPrice = "", metadata = {}) {
  const row = document.createElement("div");
  row.className = "item-row";
  if (metadata.kind) row.dataset.itemKind = metadata.kind;
  if (metadata.extraId) row.dataset.extraId = metadata.extraId;
  if (metadata.optionId) row.dataset.optionId = metadata.optionId;
  if (metadata.priceCurrency) row.dataset.priceCurrency = metadata.priceCurrency;
  row.innerHTML = `
    <input type="text" data-item="description" aria-label="Descripción del concepto" placeholder="Equipo, material o servicio">
    <input type="number" data-item="quantity" aria-label="Cantidad" min="0" step="any" placeholder="1">
    <input type="number" data-item="unitPrice" aria-label="Precio unitario" min="0" step="0.01" placeholder="0.00">
    <span class="row-total">—</span>
    <button class="remove-item" type="button" aria-label="Quitar concepto" title="Quitar concepto">×</button>`;
  row.querySelector('[data-item="description"]').value = description;
  row.querySelector('[data-item="quantity"]').value = quantity;
  row.querySelector('[data-item="unitPrice"]').value = unitPrice;
  itemRows.appendChild(row);
  updatePreview();
}

function syncInstallationNotes() {
  const hasEquipment = itemRows.querySelector('[data-item-kind="equipment"]');
  const currentNotes = fields.notes.value;
  let notesWithoutBlock = currentNotes;
  if (currentNotes.includes(installationNotesBlock)) {
    notesWithoutBlock = currentNotes
      .replace(`\n\n${installationNotesBlock}`, "")
      .replace(installationNotesBlock, "")
      .trim();
  }

  fields.notes.value = hasEquipment
    ? `${notesWithoutBlock}${notesWithoutBlock ? "\n\n" : ""}${installationNotesBlock}`
    : notesWithoutBlock;
  updatePreview();
}

function removeMatchingItemRow(matchesRow, statusElement, successMessage, missingMessage, syncNotes = false) {
  const rows = Array.from(itemRows.querySelectorAll(".item-row"));
  const row = rows.filter(matchesRow).pop();
  if (!row) {
    statusElement.textContent = missingMessage;
    statusElement.dataset.error = "true";
    return;
  }

  row.remove();
  if (itemRows.children.length === 0) addItemRow();
  if (syncNotes) syncInstallationNotes();
  else updatePreview();
  statusElement.textContent = successMessage;
  statusElement.dataset.error = "false";
}

function readItems() {
  return Array.from(itemRows.querySelectorAll(".item-row")).map((row, sourceRowIndex) => {
    const description = row.querySelector('[data-item="description"]').value.trim();
    const quantity = Math.max(0, Number(row.querySelector('[data-item="quantity"]').value) || 0);
    const unitPriceInput = row.querySelector('[data-item="unitPrice"]');
    const pricePending = row.dataset.itemKind === "material"
      && Boolean(description && quantity > 0 && unitPriceInput.value === "");
    const unitPrice = Math.max(0, Number(unitPriceInput.value) || 0);
    const amount = quantity * unitPrice;
    row.querySelector(".row-total").textContent = amount > 0
      ? formatMoney(amount)
      : pricePending
        ? "Pendiente"
        : "—";
    return {
      description,
      quantity,
      unitPrice,
      amount,
      pricePending,
      kind: row.dataset.itemKind,
      optionId: row.dataset.optionId,
      extraId: row.dataset.extraId,
      sourceRowIndex
    };
  });
}

function formatMoney(value, currency = currencySelect.value) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

function setText(id, value, fallback = "") {
  document.getElementById(id).textContent = value || fallback;
}

function displayDate(value) {
  if (!value) return "—";
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(new Date(year, month - 1, day));
}

function updatePreview() {
  const companyName = companyProfile.name;
  const warrantyPlan = document.querySelector('input[name="warranty-plan"]:checked').value;
  const laborPercentage = companyProfile.laborPercentage || 0;
  const customerName = fields.customerName.value.trim() || "Nombre del cliente";
  const contactDetails = [
    companyProfile.phone,
    companyProfile.email,
    companyProfile.address
  ].filter(Boolean);

  setText("preview-company-name", companyName);
  setText("preview-company-details", contactDetails.join(" · "));
  setText("preview-footer-company", companyName);
  setText("preview-quote-number", fields.quoteNumber.value.trim(), "Sin número");
  setText("preview-customer-name", customerName);
  setText("preview-customer-company", fields.customerCompany.value.trim());
  setText("preview-customer-contact", fields.customerContact.value.trim());
  setText("preview-service-address", fields.serviceAddress.value.trim());
  setText("preview-date", displayDate(fields.quoteDate.value));

  const validity = Number(fields.quoteValidity.value);
  setText("preview-validity", validity > 0 ? `${validity} ${validity === 1 ? "día" : "días"}` : "—");
  setText("preview-job-title", fields.jobTitle.value.trim(), "Servicio de refrigeración");
  setText("preview-notes", fields.notes.value.trim());
  setText("preview-terms", fields.terms.value.trim());
  document.getElementById("notes-section").hidden = !fields.notes.value.trim();
  document.getElementById("terms-section").hidden = !fields.terms.value.trim();
  const items = readItems();
  const visibleItems = items
    .filter((item) => item.description || item.quantity || item.unitPrice)
    .map((item) => {
      if (item.pricePending || (item.kind !== "material" && item.kind !== "additional-material")) {
        return item;
      }
      const laborMultiplier = 1 + laborPercentage / 100;
      return {
        ...item,
        unitPrice: item.unitPrice * laborMultiplier,
        amount: item.amount * laborMultiplier
      };
    });
  const itemSubtotal = visibleItems.reduce((sum, item) => sum + (item.pricePending ? 0 : item.amount), 0);
  const subtotal = itemSubtotal;
  const discountRate = Math.min(100, Math.max(0, Number(fields.discount.value) || 0));
  const taxRate = Math.min(100, Math.max(0, Number(fields.tax.value) || 0));
  const discountAmount = subtotal * discountRate / 100;
  const taxableAmount = subtotal - discountAmount;
  const taxAmount = taxableAmount * taxRate / 100;
  const totalBeforeWarranty = taxableAmount + taxAmount;
  const warrantyExtensionAmount = totalBeforeWarranty * warrantyExtensionPercentage / 100;
  const warrantyAmount = warrantyPlan === "12" ? warrantyExtensionAmount : 0;
  const quoteTotal = totalBeforeWarranty + warrantyAmount;
  const quoteTotalWithoutTax = quoteTotal - taxAmount;
  if (warrantyPlan === "12") {
    visibleItems.push({
      description: "Garantía extendida por 1 año",
      quantity: 1,
      unitPrice: warrantyAmount,
      amount: warrantyAmount
    });
  }
  previewItems.replaceChildren();
  if (visibleItems.length === 0) {
    const emptyRow = document.createElement("tr");
    emptyRow.className = "empty-items";
    const emptyCell = document.createElement("td");
    emptyCell.colSpan = 4;
    emptyCell.textContent = "Agregá los conceptos del trabajo";
    emptyRow.appendChild(emptyCell);
    previewItems.appendChild(emptyRow);
  } else {
    visibleItems.forEach((item) => {
      const row = document.createElement("tr");
      const quantityValue = item.optionId === "gas-recharge"
        ? `${new Intl.NumberFormat("es-AR", { maximumFractionDigits: 10 }).format(item.quantity)} kg`
        : item.optionId === "r141"
          ? `${new Intl.NumberFormat("es-AR", { maximumFractionDigits: 10 }).format(item.quantity)} L`
          : item.quantity || "—";
      [
        item.description || "Concepto",
        quantityValue,
        item.pricePending ? "Pendiente" : formatMoney(item.unitPrice),
        item.pricePending ? "Pendiente" : formatMoney(item.amount)
      ]
        .forEach((value) => {
          const cell = document.createElement("td");
          cell.textContent = String(value);
          row.appendChild(cell);
        });
      if (Number.isInteger(item.sourceRowIndex)) {
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "preview-delete-button";
        deleteButton.textContent = "🗑";
        deleteButton.title = "Eliminar servicio";
        deleteButton.setAttribute("aria-label", `Eliminar ${item.description || "concepto"}`);
        deleteButton.setAttribute("data-html2canvas-ignore", "true");
        deleteButton.addEventListener("click", () => {
          const sourceRows = Array.from(itemRows.querySelectorAll(".item-row"));
          sourceRows[item.sourceRowIndex]?.remove();
          if (itemRows.children.length === 0) addItemRow();
          syncInstallationNotes();
        });
        row.lastElementChild.appendChild(deleteButton);
      }
      previewItems.appendChild(row);
    });
  }

  setText(
    "preview-warranty",
    warrantyPlan === "12"
      ? `Garantía extendida por 1 año a partir de la fecha de instalación. Adicional al presupuesto: ${formatMoney(warrantyAmount)}.`
      : "Garantía gratuita por 3 meses, incluida en el presupuesto."
  );
  warrantyExtensionPrice.textContent = `Vigencia: 1 año desde la instalación. Adicional: ${formatMoney(warrantyExtensionAmount)}`;
  warrantyUpsell.textContent = `¿Querés ampliar la cobertura? La garantía extendida por 1 año, a partir de la instalación, suma ${formatMoney(warrantyExtensionAmount)} al presupuesto.`;
  warrantyUpsell.hidden = warrantyPlan !== "3";
  updateWarrantyStatus(warrantyPlan, warrantyAmount);
  setText("preview-subtotal", formatMoney(itemSubtotal));
  setText("preview-discount", `− ${formatMoney(discountAmount)}`);
  setText("preview-tax", formatMoney(taxAmount));
  setText(
    "preview-tax-label",
    `IVA (${new Intl.NumberFormat("es-AR", { maximumFractionDigits: 2 }).format(taxRate)}%)`
  );
  setText("preview-warranty-fee", formatMoney(warrantyAmount));
  document.getElementById("preview-warranty-row").style.display = warrantyPlan === "12" ? "flex" : "none";
  setText("preview-total-without-tax", formatMoney(quoteTotalWithoutTax));
  setText("preview-total", formatMoney(quoteTotal));
  document.getElementById("preview-discount-row").style.display = discountRate > 0 ? "flex" : "none";
  document.getElementById("preview-tax-row").style.display = taxRate > 0 ? "flex" : "none";
}

function updateWarrantyStatus(warrantyPlan, warrantyAmount) {
  warrantyStatus.textContent = warrantyPlan === "12"
    ? `Se suman ${formatMoney(warrantyAmount)} por la garantía extendida de 1 año desde la instalación.`
    : "La garantía gratuita de 3 meses está incluida.";
  warrantyStatus.dataset.warning = "false";
  warrantyStatus.dataset.error = "false";
}

setupChoiceSearch(extraSearch, extraChoice, extrasStatus);
setupChoiceSearch(otherWorkSearch, otherWorkChoice, otherWorkStatus);
setupChoiceSearch(materialSearch, materialChoice, materialStatus);
updateOtherWorkQuantityMode();
companyProfile = loadCompanyProfile();
fields.quoteDate.value = localDateValue();
fields.quoteNumber.value = makeQuoteNumber();
renderEquipmentPriceTable();
renderExtraOptions();
renderOtherWorkOptions();
renderMaterialOptions();
addItemRow();

Object.values(fields).forEach((field) => {
  field.addEventListener("input", updatePreview);
  field.addEventListener("change", updatePreview);
});
currencySelect.addEventListener("change", () => {
  const hasArsCatalogItems = itemRows.querySelector('[data-price-currency="ARS"]');
  if (currencySelect.value !== "ARS" && hasArsCatalogItems) {
    currencySelect.value = "ARS";
    setCatalogStatus("Los conceptos agregados tienen precios en ARS.", true);
  }
  updatePreview();
});
itemRows.addEventListener("input", updatePreview);
itemRows.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-item");
  if (!removeButton) return;
  removeButton.closest(".item-row").remove();
  if (itemRows.children.length === 0) addItemRow();
  syncInstallationNotes();
});
document.getElementById("add-item").addEventListener("click", () => addItemRow());
document.getElementById("add-additional-material").addEventListener("click", () => {
  const descriptionInput = document.getElementById("additional-material-description");
  const quantityInput = document.getElementById("additional-material-quantity");
  const unitPriceInput = document.getElementById("additional-material-unit-price");
  if (!descriptionInput.reportValidity() || !quantityInput.reportValidity() || !unitPriceInput.reportValidity()) return;

  const description = descriptionInput.value.trim();
  const quantity = Number(quantityInput.value);
  const unitPrice = Number(unitPriceInput.value);
  if (!description || !Number.isFinite(quantity) || quantity <= 0 || !Number.isFinite(unitPrice) || unitPrice <= 0) {
    additionalMaterialStatus.textContent = "Completá una descripción, cantidad y precio válidos.";
    additionalMaterialStatus.dataset.error = "true";
    return;
  }

  addItemRow(`Adicionales — ${description}`, quantity, unitPrice, { kind: "additional-material" });
  descriptionInput.value = "";
  quantityInput.value = "1";
  unitPriceInput.value = "";
  additionalMaterialStatus.textContent = "Adicional agregado al presupuesto.";
  additionalMaterialStatus.dataset.error = "false";
});
equipmentPriceTable.addEventListener("input", (event) => {
  const input = event.target.closest("[data-tier]");
  if (!input) return;
  equipmentPrices[input.dataset.tier] = input.value;
  saveEquipmentPrices();
  updateEquipmentPriceHint();
});
document.getElementById("equipment-frigorias").addEventListener("change", updateEquipmentPriceHint);
document.getElementById("cold-room-hp").addEventListener("change", updateEquipmentPriceHint);
equipmentChoice.addEventListener("change", syncEquipmentCapacityOptions);
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", syncEquipmentCapacityOptions, { once: true });
} else {
  syncEquipmentCapacityOptions();
}
extraChoice.addEventListener("change", updateExtraPriceHint);
otherWorkChoice.addEventListener("change", updateOtherWorkPriceHint);
materialChoice.addEventListener("change", updateMaterialPriceHint);
document.getElementById("add-equipment").addEventListener("click", () => {
  const quantityInput = document.getElementById("equipment-quantity");
  const capacityInput = equipmentChoice.value === "camara-frio"
    ? document.getElementById("cold-room-hp")
    : document.getElementById("equipment-frigorias");
  if (!capacityInput.reportValidity() || !quantityInput.reportValidity()) return;
  if (currencySelect.value !== "ARS") {
    setCatalogStatus("La tabla de equipos está en ARS. Cambiá la moneda del presupuesto a ARS para agregarlo.", true);
    return;
  }
  const tier = getEquipmentTier();
  if (!tier) {
    setCatalogStatus("Seleccioná una capacidad.", true);
    return;
  }
  const isAirConditioner = equipmentChoice.value === "aire-acondicionado";
  const isColdRoom = equipmentChoice.value === "camara-frio";
  const price = isAirConditioner
    ? Number(equipmentPrices[tier.id])
    : isColdRoom
      ? (tier.id === "cold-room-4hp-and-up" ? fixedColdRoomHighPrice : fixedColdRoomPrice)
      : fixedEquipmentPrice;
  if (!Number.isFinite(price) || price <= 0) {
    if (isAirConditioner) {
      setCatalogStatus("Ingresá y guardá un precio válido para esta capacidad antes de agregarla.", true);
      document.querySelector(".price-catalog").open = true;
    }
    return;
  }
  const quantity = Number(quantityInput.value);
  const equipmentDescription = quantity === 1
    ? "un equipo"
    : `${quantity} equipos`;
  const equipmentType = equipmentChoice.selectedOptions[0].textContent;
  const isRefrigerator = equipmentChoice.value === "heladera";
  const itemEquipmentType = isRefrigerator ? tier.label : equipmentType;
  const capacityDescription = isRefrigerator ? "" : ` — ${tier.label.toLowerCase()}`;
  const isRefrigerationService = isRefrigerator || equipmentChoice.value === "camara-frio";
  const itemDescription = isRefrigerationService
    ? `Mantenimiento a ${equipmentDescription} de ${itemEquipmentType.toLowerCase()}${capacityDescription}`
    : `Instalación de ${equipmentDescription} de ${itemEquipmentType.toLowerCase()}${capacityDescription}`;
  addItemRow(itemDescription, quantity, price, {
    kind: "equipment",
    optionId: `${equipmentChoice.value}-${isAirConditioner || equipmentChoice.value === "camara-frio" || isRefrigerator ? tier.id : "base"}`,
    priceCurrency: "ARS"
  });
  syncInstallationNotes();
  const equipmentStatus = isRefrigerator ? itemEquipmentType : `${equipmentType} — ${tier.label}`;
  setCatalogStatus(`${equipmentStatus}: ${isRefrigerationService ? "mantenimiento" : "instalación"} agregado al presupuesto.`, false);
});
document.getElementById("add-extra").addEventListener("click", () => {
  const quantityInput = document.getElementById("extra-quantity");
  if (!quantityInput.reportValidity()) return;
  if (currencySelect.value !== "ARS") {
    setExtrasStatus("Los precios de los extras están en ARS. Cambiá la moneda del presupuesto a ARS para agregarlos.", true);
    return;
  }
  const extra = extraOptions.find((option) => option.id === extraChoice.value);
  if (!extra) {
    setExtrasStatus("No hay extras que coincidan con la búsqueda.", true);
    return;
  }
  const existingExtra = Array.from(itemRows.querySelectorAll('[data-item-kind="extra"]'))
    .find((row) => row.dataset.extraId === extra.id);
  if (existingExtra) {
    existingExtra.querySelector('[data-item="quantity"]').value = quantityInput.value;
    existingExtra.querySelector('[data-item="unitPrice"]').value = String(extra.price);
    updatePreview();
  } else {
    addItemRow(extra.label, Number(quantityInput.value), extra.price, {
      kind: "extra",
      extraId: extra.id,
      priceCurrency: "ARS"
    });
  }
  closeChoicePicker(extraChoice);
  setExtrasStatus(`${extra.label}: agregado al presupuesto.`, false);
});
document.getElementById("add-other-work").addEventListener("click", () => {
  const quantityInput = document.getElementById("other-work-quantity");
  if (!quantityInput.reportValidity()) return;
  if (currencySelect.value !== "ARS") {
    setOtherWorkStatus("Los precios de otros trabajos están en ARS. Cambiá la moneda del presupuesto a ARS para agregarlos.", true);
    return;
  }
  const work = otherWorkOptions.find((option) => option.id === otherWorkChoice.value);
  if (!work) {
    setOtherWorkStatus("No hay trabajos que coincidan con la búsqueda.", true);
    return;
  }
  const existingWork = Array.from(itemRows.querySelectorAll('[data-item-kind="other-work"]'))
    .find((row) => row.dataset.optionId === work.id);
  if (existingWork) {
    existingWork.querySelector('[data-item="quantity"]').value = quantityInput.value;
    existingWork.querySelector('[data-item="unitPrice"]').value = String(work.price);
    updatePreview();
  } else {
    addItemRow(work.label, Number(quantityInput.value), work.price, {
      kind: "other-work",
      optionId: work.id,
      priceCurrency: "ARS"
    });
  }
  closeChoicePicker(otherWorkChoice);
  setOtherWorkStatus(`${work.label}: agregado al presupuesto.`, false);
});
addMaterialButton.addEventListener("click", () => {
  if (!materialQuantity.reportValidity()) return;
  if (currencySelect.value !== "ARS") {
    setMaterialStatus("Los precios de los materiales están en ARS. Cambiá la moneda del presupuesto a ARS para agregarlos.", true);
    return;
  }
  const material = materialOptions.find((option) => option.id === materialChoice.value);
  if (!material) {
    setMaterialStatus("No hay materiales que coincidan con la búsqueda.", true);
    return;
  }
  const existingMaterial = Array.from(itemRows.querySelectorAll('[data-item-kind="material"]'))
    .find((row) => row.dataset.optionId === material.id);
  if (existingMaterial) {
    existingMaterial.querySelector('[data-item="quantity"]').value = materialQuantity.value;
    if (material.price !== null) {
      existingMaterial.querySelector('[data-item="unitPrice"]').value = String(material.price);
    }
    updatePreview();
  } else {
    addItemRow(material.label, Number(materialQuantity.value), material.price === null ? "" : material.price, {
      kind: "material",
      optionId: material.id,
      priceCurrency: "ARS"
    });
  }
  closeChoicePicker(materialChoice);
  setMaterialStatus(
    material.price === null
      ? `${material.label}: agregado. Completá el precio unitario en la tabla antes de generar el PDF.`
      : `${material.label}: agregado al presupuesto.`,
    false
  );
});
document.getElementById("add-pipe").addEventListener("click", () => {
  if (currencySelect.value !== "ARS") {
    setExtrasStatus("La cañería tiene precio en ARS. Cambiá la moneda del presupuesto a ARS para agregarla.", true);
    return;
  }
  const meters = Number(document.getElementById("extra-pipe-meters").value);
  if (!Number.isFinite(meters) || meters <= 0) {
    document.getElementById("extra-pipe-meters").reportValidity();
    return;
  }
  const existingPipe = itemRows.querySelector('[data-item-kind="pipe"]');
  if (existingPipe) {
    existingPipe.querySelector('[data-item="quantity"]').value = String(meters);
    updatePreview();
    setExtrasStatus("Se actualizó la cantidad de cañería adicional.", false);
    return;
  }
  addItemRow("Cañería adicional (3 m incluidos en instalación)", meters, pipePricePerMeter, {
    kind: "pipe",
    priceCurrency: "ARS"
  });
  setExtrasStatus("Cañería adicional agregada al presupuesto.", false);
});
document.getElementById("remove-equipment").addEventListener("click", () => {
  const tier = getEquipmentTier();
  const isCapacitySpecific = equipmentChoice.value === "aire-acondicionado"
    || equipmentChoice.value === "camara-frio"
    || equipmentChoice.value === "heladera";
  const capacityId = isCapacitySpecific ? (tier ? tier.id : "") : "base";
  const optionId = `${equipmentChoice.value}-${capacityId}`;
  removeMatchingItemRow(
    (row) => row.dataset.itemKind === "equipment" && row.dataset.optionId === optionId,
    catalogStatus,
    "Equipo seleccionado: instalación eliminada.",
    "No hay una instalación igual para eliminar.",
    true
  );
});
document.getElementById("remove-extra").addEventListener("click", () => {
  const extra = extraOptions.find((option) => option.id === extraChoice.value);
  removeMatchingItemRow(
    (row) => row.dataset.itemKind === "extra" && row.dataset.extraId === extraChoice.value,
    extrasStatus,
    `${extra ? extra.label : "Extra"}: eliminado del presupuesto.`,
    "No hay un extra seleccionado en el presupuesto para eliminar."
  );
});
document.getElementById("remove-other-work").addEventListener("click", () => {
  const work = otherWorkOptions.find((option) => option.id === otherWorkChoice.value);
  removeMatchingItemRow(
    (row) => row.dataset.itemKind === "other-work" && row.dataset.optionId === otherWorkChoice.value,
    otherWorkStatus,
    `${work ? work.label : "Trabajo"}: eliminado del presupuesto.`,
    "No hay un trabajo seleccionado en el presupuesto para eliminar."
  );
});
document.getElementById("remove-material").addEventListener("click", () => {
  const material = materialOptions.find((option) => option.id === materialChoice.value);
  removeMatchingItemRow(
    (row) => row.dataset.itemKind === "material" && row.dataset.optionId === materialChoice.value,
    materialStatus,
    `${material ? material.label : "Material"}: eliminado del presupuesto.`,
    "No hay un material seleccionado en el presupuesto para eliminar."
  );
});
document.getElementById("remove-pipe").addEventListener("click", () => {
  removeMatchingItemRow(
    (row) => row.dataset.itemKind === "pipe",
    extrasStatus,
    "Cañería adicional eliminada del presupuesto.",
    "No hay cañería adicional en el presupuesto para eliminar."
  );
});
document.getElementById("remove-additional-material").addEventListener("click", () => {
  removeMatchingItemRow(
    (row) => row.dataset.itemKind === "additional-material",
    additionalMaterialStatus,
    "Último adicional eliminado del presupuesto.",
    "No hay adicionales en el presupuesto para eliminar."
  );
});
function getPdfFilename() {
  const customerName = fields.customerName.value.trim()
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/[. ]+$/g, "");
  const quoteDate = fields.quoteDate.value
    ? fields.quoteDate.value.split("-").reverse().join("-")
    : "sin-fecha";
  return `${customerName || "Presupuesto"} - ${quoteDate}`;
}

function setPdfStatus(message, isError = false) {
  pdfStatus.textContent = message;
  pdfStatus.dataset.error = String(isError);
}

function showPdfShareFallback(pdfFile) {
  if (generatedPdfUrl) URL.revokeObjectURL(generatedPdfUrl);
  generatedPdfUrl = URL.createObjectURL(pdfFile);
  pdfDownloadLink.href = generatedPdfUrl;
  pdfDownloadLink.download = pdfFile.name;
  whatsappPdfLink.href = `https://wa.me/?text=${encodeURIComponent(`Hola, te comparto el presupuesto ${pdfFile.name.replace(/\.pdf$/i, "")}.`)}`;
  pdfShareFallback.hidden = false;
}

async function shareQuotePdf() {
  if (!fields.customerName.reportValidity()) return;
  if (readItems().some((item) => item.pricePending)) {
    setPdfStatus("Completá los precios unitarios pendientes antes de generar el PDF.", true);
    return;
  }
  updatePreview();
  pdfShareFallback.hidden = true;
  pdfShareButtons.forEach((button) => { button.disabled = true; });
  setPdfStatus("Generando el PDF…");

  let pdfFile;
  try {
    const pdfBlob = await html2pdf()
      .set({
        margin: [8, 8, 8, 8],
        filename: `${getPdfFilename()}.pdf`,
        image: { type: "jpeg", quality: .98 },
        html2canvas: { scale: 2, scrollX: 0, scrollY: 0, useCORS: true, backgroundColor: "#ffffff", logging: false },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["css", "legacy"], avoid: [".document-footer", ".document-warranty", ".document-info", ".job-banner"] }
      })
      .from(document.getElementById("quote-document"))
      .outputPdf("blob");
    pdfFile = new File([pdfBlob], `${getPdfFilename()}.pdf`, { type: "application/pdf" });
    finalizeCurrentQuote();
  } catch (error) {
    console.error("No se pudo generar el PDF del presupuesto.", error);
    setPdfStatus("No se pudo generar el PDF. Revisá los datos e intentá nuevamente.", true);
    pdfShareButtons.forEach((button) => { button.disabled = false; });
    return;
  }

  try {
    const canShareFile = typeof navigator.share === "function"
      && typeof navigator.canShare === "function"
      && navigator.canShare({ files: [pdfFile] });
    if (!canShareFile) {
      showPdfShareFallback(pdfFile);
      setPdfStatus("Este navegador no puede compartir archivos directamente. Descargá el PDF y adjuntalo en WhatsApp.");
      return;
    }

    await navigator.share({
      files: [pdfFile],
      title: getPdfFilename(),
      text: `Presupuesto para ${fields.customerName.value.trim()}`
    });
    setPdfStatus("PDF listo para compartir. Elegí WhatsApp y confirmá el envío.");
  } catch (error) {
    showPdfShareFallback(pdfFile);
    if (error.name === "AbortError") {
      setPdfStatus("Se canceló el menú de compartir. Podés descargar el PDF o volver a intentarlo.");
    } else {
      console.error("No se pudo compartir el PDF; se habilitó la descarga manual.", error);
      setPdfStatus("No se pudo abrir el menú de compartir. Descargá el PDF y adjuntalo en WhatsApp.");
    }
  } finally {
    pdfShareButtons.forEach((button) => { button.disabled = false; });
  }
}

pdfShareButtons.forEach((button) => button.addEventListener("click", shareQuotePdf));
warrantyOptions.forEach((option) => option.addEventListener("change", () => updatePreview()));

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

  window.addEventListener("pageshow", () => {
    companyProfile = loadCompanyProfile();
    updatePreview();
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== companyProfileStorageKey) return;
    companyProfile = loadCompanyProfile();
    updatePreview();
  });