/**
 * Vintage Blue — Informational Page Renderers
 * Generates aesthetic, minimalistic HTML for Shipping, Returns, Size Guide, and FAQs.
 */

import {
  brandMeta,
  shippingData,
  returnsData,
  sizeGuideData,
  faqsData,
  getCrossLinks
} from "./infoData.js";

// Helper to escape HTML safely
function esc(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Render Accordion component
function renderAccordion(items) {
  if (!items || !items.length) return "";
  return `
    <div class="info-acc" role="region" aria-label="FAQ Accordion">
      ${items
        .map(
          (item) => `
        <div class="info-acc-item">
          <button type="button" class="info-acc-trigger" id="acc-btn-${item.id}" aria-expanded="false" aria-controls="acc-panel-${item.id}">
            <span class="info-acc-q">${esc(item.q)}</span>
            <span class="info-acc-icon" aria-hidden="true">+</span>
          </button>
          <div class="info-acc-panel" id="acc-panel-${item.id}" role="region" aria-labelledby="acc-btn-${item.id}" hidden>
            <p>${esc(item.a)}</p>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

// Render bottom cross-navigation links
function renderCrossLinks(currentPage) {
  const links = getCrossLinks(currentPage);
  return `
    <div class="info-cross-links rv">
      <span class="info-cross-title">Help &amp; Information</span>
      <nav class="info-cross-list" aria-label="Related informational pages">
        ${links
          .map(
            (l) => `
          <a href="${l.href}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>
        `
          )
          .join("")}
      </nav>
    </div>
  `;
}

// 1. Shipping Page
export function renderShippingPage() {
  return `
    <article class="info-page" aria-labelledby="infoShippingTitle">
      <header class="info-page-header rv">
        <h1 class="info-page-title" id="infoShippingTitle">${esc(shippingData.title)}</h1>
        <p class="info-page-intro">${esc(shippingData.intro)}</p>
      </header>

      ${shippingData.sections
        .map(
          (sec) => `
        <section class="info-sec rv">
          <h2 class="info-sec-label">${esc(sec.label)}</h2>
          <div class="info-sec-content">
            ${sec.content.map((p) => `<p>${esc(p)}</p>`).join("")}
          </div>
        </section>
      `
        )
        .join("")}

      <section class="info-sec rv" aria-labelledby="shippingFaqHeading">
        <h2 class="info-sec-label" id="shippingFaqHeading">Shipping FAQs</h2>
        <div class="info-sec-content">
          ${renderAccordion(shippingData.faqs)}
        </div>
      </section>

      ${renderCrossLinks("shipping")}
    </article>
  `;
}

// 2. Returns & Exchanges Page
export function renderReturnsPage() {
  return `
    <article class="info-page" aria-labelledby="infoReturnsTitle">
      <header class="info-page-header rv">
        <h1 class="info-page-title" id="infoReturnsTitle">${esc(returnsData.title)}</h1>
        <p class="info-page-intro">${esc(returnsData.intro)}</p>
      </header>

      ${returnsData.sections
        .map(
          (sec) => `
        <section class="info-sec rv">
          <h2 class="info-sec-label">${esc(sec.label)}</h2>
          <div class="info-sec-content">
            ${sec.content.map((p) => `<p>${esc(p)}</p>`).join("")}
          </div>
        </section>
      `
        )
        .join("")}

      <section class="info-sec rv" aria-labelledby="returnsFaqHeading">
        <h2 class="info-sec-label" id="returnsFaqHeading">Returns FAQs</h2>
        <div class="info-sec-content">
          ${renderAccordion(returnsData.faqs)}
        </div>
      </section>

      ${renderCrossLinks("returns")}
    </article>
  `;
}

// 3. Size Guide Page
export function renderSizeGuidePage() {
  const { bottomsTable, topsTable, howToMeasure, fitGuide, betweenSizesNote } = sizeGuideData;

  return `
    <article class="info-page" aria-labelledby="infoSizeTitle">
      <header class="info-page-header rv">
        <h1 class="info-page-title" id="infoSizeTitle">${esc(sizeGuideData.title)}</h1>
        <p class="info-page-intro">${esc(sizeGuideData.intro)}</p>
      </header>

      <!-- How to measure -->
      <section class="info-sec rv">
        <h2 class="info-sec-label">How to Measure</h2>
        <div class="info-sec-content">
          <p><strong>Bottoms (Jeans, Pants &amp; Cargos)</strong></p>
          <ol class="info-steps">
            ${howToMeasure.bottoms
              .map(
                (step) => `
              <li><strong>${esc(step.step)}</strong> — ${esc(step.desc)}</li>
            `
              )
              .join("")}
          </ol>

          <p style="margin-top: 24px;"><strong>Tops (Shirts &amp; Jackets)</strong></p>
          <ol class="info-steps">
            ${howToMeasure.tops
              .map(
                (step) => `
              <li><strong>${esc(step.step)}</strong> — ${esc(step.desc)}</li>
            `
              )
              .join("")}
          </ol>
        </div>
      </section>

      <!-- Bottoms Size Table -->
      <section class="info-sec rv">
        <h2 class="info-sec-label">Bottoms Chart</h2>
        <div class="info-sec-content">
          <div class="info-table-wrap">
            <div class="info-table-header">
              <h3 class="info-table-title">${esc(bottomsTable.title)}</h3>
              <p class="info-table-note">${esc(bottomsTable.note)}</p>
            </div>
            <div class="info-table-scroll" tabindex="0" role="region" aria-label="Bottoms measurements table">
              <table class="info-table">
                <thead>
                  <tr>
                    ${bottomsTable.columns.map((col) => `<th scope="col">${esc(col)}</th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  ${bottomsTable.rows
                    .map(
                      (row) => `
                    <tr>
                      <th scope="row">${esc(row.size)}</th>
                      <td>${esc(row.waist)}</td>
                      <td>${esc(row.hip)}</td>
                      <td>${esc(row.rise)}</td>
                      <td>${esc(row.inseam)}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <!-- Tops Size Table -->
      <section class="info-sec rv">
        <h2 class="info-sec-label">Tops Chart</h2>
        <div class="info-sec-content">
          <div class="info-table-wrap">
            <div class="info-table-header">
              <h3 class="info-table-title">${esc(topsTable.title)}</h3>
              <p class="info-table-note">${esc(topsTable.note)}</p>
            </div>
            <div class="info-table-scroll" tabindex="0" role="region" aria-label="Tops measurements table">
              <table class="info-table">
                <thead>
                  <tr>
                    ${topsTable.columns.map((col) => `<th scope="col">${esc(col)}</th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  ${topsTable.rows
                    .map(
                      (row) => `
                    <tr>
                      <th scope="row">${esc(row.size)}</th>
                      <td>${esc(row.chest)}</td>
                      <td>${esc(row.shoulder)}</td>
                      <td>${esc(row.sleeve)}</td>
                      <td>${esc(row.length)}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <!-- Fit Guide -->
      <section class="info-sec rv">
        <h2 class="info-sec-label">Our Fits</h2>
        <div class="info-sec-content">
          <div class="info-fit-list">
            ${fitGuide
              .map(
                (fit) => `
              <div class="info-fit-item">
                <span class="info-fit-name">${esc(fit.name)}</span>
                <span class="info-fit-desc">${esc(fit.desc)}</span>
              </div>
            `
              )
              .join("")}
          </div>
          <p style="margin-top: 24px; font-size: 13.5px; color: var(--g-soft);">${esc(betweenSizesNote)}</p>
        </div>
      </section>

      ${renderCrossLinks("size-guide")}
    </article>
  `;
}

// 4. General FAQs Page
export function renderFaqsPage() {
  return `
    <article class="info-page" aria-labelledby="infoFaqsTitle">
      <header class="info-page-header rv">
        <h1 class="info-page-title" id="infoFaqsTitle">${esc(faqsData.title)}</h1>
        <p class="info-page-intro">${esc(faqsData.intro)}</p>
      </header>

      ${faqsData.groups
        .map(
          (grp) => `
        <section class="info-sec rv" aria-labelledby="faq-grp-${esc(grp.groupLabel.replace(/\s+/g, "-").toLowerCase())}">
          <h2 class="info-sec-label" id="faq-grp-${esc(grp.groupLabel.replace(/\s+/g, "-").toLowerCase())}">${esc(grp.groupLabel)}</h2>
          <div class="info-sec-content">
            ${renderAccordion(grp.items)}
          </div>
        </section>
      `
        )
        .join("")}

      ${renderCrossLinks("faqs")}
    </article>
  `;
}

// Accordion Interactive Binding
export function bindInfoPageAccordions() {
  const triggers = document.querySelectorAll(".info-acc-trigger");
  triggers.forEach((btn) => {
    btn.onclick = () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);
      if (!panel) return;

      if (isExpanded) {
        btn.setAttribute("aria-expanded", "false");
        panel.hidden = true;
      } else {
        btn.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    };
  });
}
