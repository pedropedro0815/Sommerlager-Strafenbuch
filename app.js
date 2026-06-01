const PREFERENCES_STORAGE_KEY = "strafenbuch-preferences";
const ENTRIES_STORAGE_KEY = "strafenbuch-entries";

const state = {
  preferences: createInitialPreferences(),
  entries: [],
  filter: "open"
};

const themeModeButtonEls = Array.from(document.querySelectorAll('[data-action="theme"]'));
const contrastButtonEls = Array.from(document.querySelectorAll('[data-action="contrast"]'));
const copyButtonEl = document.querySelector("#copyButton");
const openTextViewButtonEl = document.querySelector("#openTextViewButton");
const resetButtonEl = document.querySelector("#resetButton");
const copyStatusEl = document.querySelector("#copyStatus");
const emptyStateEl = document.querySelector("#workspaceEmptyState");
const penaltyListEl = document.querySelector("#penaltyList");
const filterButtonEls = Array.from(document.querySelectorAll(".filter-button"));
const addEntryButtonEl = document.querySelector("#addEntryButton");
const entryDialogEl = document.querySelector("#entryDialog");
const entryFormEl = document.querySelector("#entryForm");
const cancelDialogButtonEl = document.querySelector("#cancelDialogButton");
const groupInputEl = document.querySelector("#groupInput");
const dateInputEl = document.querySelector("#dateInput");
const incidentInputEl = document.querySelector("#incidentInput");
const penaltyInputEl = document.querySelector("#penaltyInput");
const themeColorMetaEl = document.querySelector('meta[name="theme-color"]');
const prefersDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

init();

function init() {
  restorePreferences();
  restoreEntries();
  applyPreferences();
  render();

  copyButtonEl.addEventListener("click", handlePrimaryExportAction);
  openTextViewButtonEl.addEventListener("click", openTextView);
  resetButtonEl.addEventListener("click", handleResetEntries);
  addEntryButtonEl.addEventListener("click", openEntryDialog);
  cancelDialogButtonEl.addEventListener("click", closeEntryDialog);
  entryFormEl.addEventListener("submit", handleEntrySubmit);

  filterButtonEls.forEach((button) => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      render();
    });
  });

  penaltyListEl.addEventListener("change", handlePenaltyListChange);

  themeModeButtonEls.forEach((button) => {
    button.addEventListener("click", cycleThemeMode);
  });
  contrastButtonEls.forEach((button) => {
    button.addEventListener("click", toggleContrastMode);
  });

  updateActionButtons();
  updateScrollProgress();

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateActionButtons);
  window.addEventListener("orientationchange", updateActionButtons);

  prefersDarkQuery.addEventListener("change", () => {
    if (state.preferences.themeMode === "system") {
      applyPreferences();
    }
  });
}

function createInitialPreferences() {
  return {
    themeMode: "system",
    contrastMode: "normal"
  };
}

function restorePreferences() {
  try {
    const savedPreferences = JSON.parse(localStorage.getItem(PREFERENCES_STORAGE_KEY));

    if (!savedPreferences || typeof savedPreferences !== "object") {
      return;
    }

    const allowedThemeModes = ["system", "light", "dark"];
    const allowedContrastModes = ["normal", "high"];

    state.preferences.themeMode = allowedThemeModes.includes(savedPreferences.themeMode)
      ? savedPreferences.themeMode
      : "system";
    state.preferences.contrastMode = allowedContrastModes.includes(savedPreferences.contrastMode)
      ? savedPreferences.contrastMode
      : "normal";
  } catch (error) {
    console.warn("Einstellungen konnten nicht geladen werden.", error);
  }
}

function persistPreferences() {
  try {
    localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(state.preferences));
  } catch (error) {
    console.warn("Einstellungen konnten nicht gespeichert werden.", error);
  }
}

function restoreEntries() {
  try {
    const savedEntries = JSON.parse(localStorage.getItem(ENTRIES_STORAGE_KEY));

    if (!Array.isArray(savedEntries)) {
      state.entries = [];
      return;
    }

    state.entries = savedEntries
      .filter((entry) => isValidEntry(entry))
      .map((entry) => ({
        id: String(entry.id),
        group: String(entry.group).trim(),
        happenedAt: String(entry.happenedAt),
        incident: String(entry.incident).trim(),
        penalty: String(entry.penalty).trim(),
        done: Boolean(entry.done),
        createdAt: Number(entry.createdAt) || Date.now()
      }));
  } catch (error) {
    console.warn("Eintraege konnten nicht geladen werden.", error);
    state.entries = [];
  }
}

function persistEntries() {
  try {
    localStorage.setItem(ENTRIES_STORAGE_KEY, JSON.stringify(state.entries));
  } catch (error) {
    console.warn("Eintraege konnten nicht gespeichert werden.", error);
    showCopyStatus("Speichern fehlgeschlagen. Browser-Speicher ist evtl. blockiert.");
  }
}

function isValidEntry(entry) {
  if (!entry || typeof entry !== "object") {
    return false;
  }

  return (
    typeof entry.id === "string" &&
    typeof entry.group === "string" && entry.group.trim().length > 0 &&
    typeof entry.happenedAt === "string" && entry.happenedAt.trim().length > 0 &&
    typeof entry.incident === "string" && entry.incident.trim().length > 0 &&
    typeof entry.penalty === "string" && entry.penalty.trim().length > 0
  );
}

function getResolvedTheme() {
  if (state.preferences.themeMode === "system") {
    return prefersDarkQuery.matches ? "dark" : "light";
  }

  return state.preferences.themeMode;
}

function applyPreferences() {
  const resolvedTheme = getResolvedTheme();
  document.documentElement.setAttribute("data-theme", resolvedTheme);
  document.documentElement.setAttribute("data-contrast", state.preferences.contrastMode);

  if (themeColorMetaEl) {
    themeColorMetaEl.content = resolvedTheme === "dark" ? "#0f1714" : "#1f4d40";
  }

  updatePreferenceButtons();
}

function updatePreferenceButtons() {
  const modeLabels = {
    system: "System",
    light: "Hell",
    dark: "Dunkel"
  };

  const modeIcons = {
    system: "⚙",
    light: "☀",
    dark: "☾"
  };

  themeModeButtonEls.forEach((button) => {
    button.textContent = `Design: ${modeLabels[state.preferences.themeMode]}`;
    button.setAttribute("aria-pressed", String(state.preferences.themeMode !== "system"));
    button.setAttribute("data-icon", modeIcons[state.preferences.themeMode]);
    button.setAttribute("aria-label", `Designmodus wechseln (aktuell: ${modeLabels[state.preferences.themeMode]})`);
    button.title = `Design: ${modeLabels[state.preferences.themeMode]}`;
  });

  const isHighContrast = state.preferences.contrastMode === "high";
  contrastButtonEls.forEach((button) => {
    button.textContent = isHighContrast ? "Kontrast: Hoch" : "Kontrast: Normal";
    button.setAttribute("aria-pressed", String(isHighContrast));
    button.setAttribute("data-icon", isHighContrast ? "◑" : "◐");
    button.setAttribute("aria-label", isHighContrast ? "Kontrast umschalten (aktuell: hoch)" : "Kontrast umschalten (aktuell: normal)");
    button.title = isHighContrast ? "Kontrast: Hoch" : "Kontrast: Normal";
  });
}

function cycleThemeMode() {
  const modes = ["system", "light", "dark"];
  const currentIndex = modes.indexOf(state.preferences.themeMode);
  state.preferences.themeMode = modes[(currentIndex + 1) % modes.length];
  persistPreferences();
  applyPreferences();
}

function toggleContrastMode() {
  state.preferences.contrastMode = state.preferences.contrastMode === "high" ? "normal" : "high";
  persistPreferences();
  applyPreferences();
}

function openEntryDialog() {
  entryFormEl.reset();
  dateInputEl.value = getDefaultDateTimeLocal();

  if (typeof entryDialogEl.showModal === "function") {
    entryDialogEl.showModal();
  } else {
    entryDialogEl.setAttribute("open", "open");
  }

  groupInputEl.focus();
}

function closeEntryDialog() {
  if (typeof entryDialogEl.close === "function") {
    entryDialogEl.close();
  } else {
    entryDialogEl.removeAttribute("open");
  }
}

function handleEntrySubmit(event) {
  event.preventDefault();

  const group = groupInputEl.value.trim();
  const happenedAt = dateInputEl.value;
  const incident = incidentInputEl.value.trim();
  const penalty = penaltyInputEl.value.trim();

  if (!group || !happenedAt || !incident || !penalty) {
    showCopyStatus("Bitte alle Felder ausfuellen.");
    return;
  }

  const createdAt = Date.now();

  state.entries.push({
    id: `entry-${createdAt}-${Math.random().toString(36).slice(2, 7)}`,
    group,
    happenedAt,
    incident,
    penalty,
    done: false,
    createdAt
  });

  persistEntries();
  closeEntryDialog();
  state.filter = "open";
  render();
  showCopyStatus("Eintrag wurde gespeichert.");
}

function handlePenaltyListChange(event) {
  const checkbox = event.target.closest("input[data-entry-id]");

  if (!checkbox) {
    return;
  }

  const entryId = checkbox.dataset.entryId;
  const entry = state.entries.find((item) => item.id === entryId);

  if (!entry) {
    return;
  }

  entry.done = checkbox.checked;
  persistEntries();
  render();
  showCopyStatus(entry.done ? "Strafe wurde als abgegolten markiert." : "Strafe ist wieder offen.");
}

function handleResetEntries() {
  if (!state.entries.length) {
    showCopyStatus("Keine Daten zum Zuruecksetzen vorhanden.");
    return;
  }

  const confirmed = window.confirm("Alle Eintraege wirklich loeschen?");

  if (!confirmed) {
    return;
  }

  state.entries = [];
  persistEntries();
  render();
  showCopyStatus("Alle Eintraege wurden geloescht.");
}

function getFilteredEntries() {
  const sortedEntries = [...state.entries].sort((left, right) => {
    if (left.done !== right.done) {
      return Number(left.done) - Number(right.done);
    }

    const leftTime = Number(new Date(left.happenedAt)) || 0;
    const rightTime = Number(new Date(right.happenedAt)) || 0;
    return rightTime - leftTime;
  });

  if (state.filter === "open") {
    return sortedEntries.filter((entry) => !entry.done);
  }

  if (state.filter === "done") {
    return sortedEntries.filter((entry) => entry.done);
  }

  return sortedEntries;
}

function render() {
  const entries = getFilteredEntries();

  filterButtonEls.forEach((button) => {
    const isActive = button.dataset.filter === state.filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  penaltyListEl.innerHTML = entries.map((entry) => renderEntryCard(entry)).join("");

  if (!entries.length) {
    emptyStateEl.hidden = false;

    if (state.filter === "open") {
      emptyStateEl.textContent = "Keine offenen Strafen vorhanden.";
    } else if (state.filter === "done") {
      emptyStateEl.textContent = "Noch keine Strafe wurde als abgegolten markiert.";
    } else {
      emptyStateEl.textContent = "Noch keine Eintraege vorhanden. Klicke auf Plus, um zu starten.";
    }
  } else {
    emptyStateEl.hidden = true;
    emptyStateEl.textContent = "";
  }

  updateActionButtons();
}

function renderEntryCard(entry) {
  const happenedAtLabel = formatDateTime(entry.happenedAt);
  const cardClassName = entry.done ? "penalty-card penalty-card--done" : "penalty-card";
  const badgeText = entry.done ? "Abgegolten" : "Offen";

  return `
    <li class="${cardClassName}">
      <div class="penalty-card__top">
        <div>
          <p class="penalty-card__group">${escapeHtml(entry.group)}</p>
          <p class="penalty-card__date">${escapeHtml(happenedAtLabel)}</p>
        </div>
        <span class="penalty-badge">${badgeText}</span>
      </div>

      <p class="penalty-card__incident">
        <span class="penalty-card__label">Was gemacht:</span>
        ${escapeHtml(entry.incident)}
      </p>
      <p class="penalty-card__penalty">
        <span class="penalty-card__label">Strafe:</span>
        ${escapeHtml(entry.penalty)}
      </p>

      <div class="penalty-card__footer">
        <label class="penalty-checkbox">
          <input type="checkbox" data-entry-id="${escapeHtml(entry.id)}" ${entry.done ? "checked" : ""}>
          Abgegolten
        </label>
      </div>
    </li>
  `;
}

function formatDateTime(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("de-DE", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

function getDefaultDateTimeLocal() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const localDate = new Date(now.getTime() - offset * 60000);
  return localDate.toISOString().slice(0, 16);
}

function buildExportText() {
  const allEntries = getFilteredEntries();

  const lines = [
    "Sommerlager Strafenbuch",
    "======================",
    "",
    `Filter: ${state.filter === "open" ? "Offen" : state.filter === "done" ? "Abgegolten" : "Alle"}`,
    `Stand: ${new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeStyle: "short" }).format(new Date())}`,
    ""
  ];

  if (!allEntries.length) {
    lines.push("Keine Eintraege im aktuellen Filter.");
    return lines.join("\n");
  }

  allEntries.forEach((entry, index) => {
    lines.push(`${index + 1}. ${entry.group} - ${formatDateTime(entry.happenedAt)}`);
    lines.push(`   Was gemacht: ${entry.incident}`);
    lines.push(`   Strafe: ${entry.penalty}`);
    lines.push(`   Status: ${entry.done ? "Abgegolten" : "Offen"}`);
    lines.push("");
  });

  return lines.join("\n");
}

function isLikelyMobileDevice() {
  const matchesMobileAgent = /Android|iPhone|iPad|iPod|Windows Phone|Mobile/i.test(navigator.userAgent);
  const hasCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  return matchesMobileAgent || hasCoarsePointer;
}

function canUseWebShareForText() {
  return window.isSecureContext && typeof navigator.share === "function";
}

function shouldPreferNativeShare() {
  return isLikelyMobileDevice() && canUseWebShareForText();
}

async function handlePrimaryExportAction() {
  const text = buildExportText();

  copyButtonEl.disabled = true;
  copyButtonEl.setAttribute("aria-busy", "true");

  try {
    if (shouldPreferNativeShare()) {
      try {
        await navigator.share({
          title: "Sommerlager Strafenbuch",
          text
        });
        showCopyStatus("Strafenliste wurde geteilt.");
        return;
      } catch (error) {
        const copiedAfterShareError = await copyTemplateTextToClipboard(text, {
          successMessage: "Teilen abgebrochen. Strafenliste wurde kopiert.",
          fallbackMessage: "Teilen nicht moeglich. Strafenliste wurde kopiert (Fallback).",
          manualMessage: "Teilen nicht moeglich. Bitte Text manuell markieren und kopieren."
        });

        if (!copiedAfterShareError) {
          console.warn("Teilen und Kopieren sind fehlgeschlagen.", error);
        }

        return;
      }
    }

    await copyTemplateTextToClipboard(text, {
      successMessage: "Strafenliste wurde kopiert.",
      fallbackMessage: "Strafenliste wurde kopiert (Fallback).",
      manualMessage: "Kopieren nicht moeglich. Bitte Text manuell markieren."
    });
  } finally {
    copyButtonEl.disabled = false;
    copyButtonEl.setAttribute("aria-busy", "false");
  }
}

async function copyTemplateTextToClipboard(text, options = {}) {
  const successMessage = options.successMessage ?? "Text wurde kopiert.";
  const fallbackMessage = options.fallbackMessage ?? "Text wurde kopiert (Fallback).";
  const manualMessage = options.manualMessage ?? "Kopieren nicht moeglich. Bitte Text manuell markieren.";

  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error("Clipboard API nicht verfuegbar");
    }

    await navigator.clipboard.writeText(text);
    showCopyStatus(successMessage);
    return true;
  } catch (error) {
    console.warn("Clipboard API nicht verfuegbar, Fallback wird genutzt.", error);
    const copied = copyTextFallback(text);

    if (copied) {
      showCopyStatus(fallbackMessage);
      return true;
    }

    showCopyStatus(manualMessage);
    return false;
  }
}

function openTextView() {
  const text = buildExportText();
  const openedWindow = window.open("", "_blank");

  if (!openedWindow) {
    showCopyStatus("Textansicht wurde vom Browser blockiert. Bitte Pop-ups erlauben.");
    return;
  }

  openedWindow.document.write(`<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Strafenbuch Textansicht</title>
  <style>
    body {
      margin: 0;
      padding: 20px;
      color: #2e2418;
      background: #f7f1e6;
      font-family: "Segoe UI", Tahoma, sans-serif;
    }

    h1 {
      margin: 0 0 16px;
      font-size: 1.4rem;
    }

    pre {
      margin: 0;
      padding: 16px;
      border: 1px solid #ded0b4;
      border-radius: 12px;
      background: #fffdf7;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      font-family: "Cascadia Mono", Consolas, monospace;
      line-height: 1.5;
    }
  </style>
</head>
<body>
  <h1>Sommerlager Strafenbuch (Textansicht)</h1>
  <pre>${escapeHtml(text)}</pre>
</body>
</html>`);
  openedWindow.document.close();
  showCopyStatus("Textansicht wurde in einem neuen Tab geoeffnet.");
}

function copyTextFallback(text) {
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";

    document.body.append(textarea);
    textarea.focus();
    textarea.setSelectionRange(0, textarea.value.length);

    const successful = document.execCommand("copy");
    textarea.remove();
    return successful;
  } catch (error) {
    console.warn("Fallback-Kopieren ist fehlgeschlagen.", error);
    return false;
  }
}

function updateActionButtons() {
  copyButtonEl.textContent = shouldPreferNativeShare()
    ? "Liste teilen"
    : "Liste kopieren";

  const isNarrowViewport = window.matchMedia("(max-width: 679px)").matches;
  openTextViewButtonEl.hidden = isNarrowViewport;
}

function updateScrollProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  if (maxScroll <= 0) {
    document.documentElement.style.setProperty("--scroll-progress", "0");
    return;
  }

  const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function showCopyStatus(message) {
  copyStatusEl.textContent = message;

  if (!message) {
    return;
  }

  window.clearTimeout(showCopyStatus.timeoutId);
  showCopyStatus.timeoutId = window.setTimeout(() => {
    copyStatusEl.textContent = "";
  }, 2600);
}
