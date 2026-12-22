import { PROJECT_CONFIG } from '../config/project';
import { CONFIGURATIONS, type ConfigurationItem } from '../data/configurations';
import { SAMPLE_COST_COMPONENTS, SAMPLE_PAYMENT_PLAN } from '../data/pricing';
import { formatINR } from './formatters';

function wrapPrintableHtml(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title} — ${PROJECT_CONFIG.name}</title>
  <style>
    body { font-family: 'Inter', Arial, sans-serif; color: #242424; background: #F7F5F0; margin: 0; padding: 40px; line-height: 1.6; }
    .card { max-width: 820px; margin: 0 auto; background: #FFFFFF; padding: 40px; border: 1px solid #EAE8E2; }
    .badge { display: inline-block; background: #242424; color: #B89B62; padding: 6px 12px; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; }
    h1 { font-size: 28px; margin: 16px 0 8px; }
    h2 { font-size: 18px; margin-top: 28px; border-bottom: 1px solid #EAE8E2; padding-bottom: 6px; color: #242424; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px; }
    th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #EAE8E2; }
    th { background: #F7F5F0; font-weight: 600; }
    .disclaimer { margin-top: 32px; padding: 16px; background: #F7F5F0; border-left: 3px solid #B89B62; font-size: 12px; color: #555; }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">${PROJECT_CONFIG.demoLabel}</div>
    ${bodyHtml}
    <div class="disclaimer">
      <strong>Important Notice:</strong> ${PROJECT_CONFIG.compliance.reraNote}
      <br/>MahaRERA Placeholder: ${PROJECT_CONFIG.compliance.reraNumber}
    </div>
  </div>
</body>
</html>`;
}

export function generateProjectBrochureHtml(requesterName?: string): string {
  const rows = CONFIGURATIONS.map(
    (c) => `
      <tr>
        <td><strong>${c.title}</strong></td>
        <td>${c.carpetAreaSqFt} sq.ft.</td>
        <td>${c.balconyAreaSqFt} sq.ft.</td>
        <td>${c.bedrooms} Bed / ${c.bathrooms} Bath</td>
        <td>${formatINR(c.startingPriceINR)}*</td>
      </tr>`
  ).join('');

  const greeting = requesterName ? `<p>Prepared for: <strong>${requesterName}</strong> (Demo Download)</p>` : '';

  return wrapPrintableHtml(
    'Project Concept Brochure',
    `
    <h1>${PROJECT_CONFIG.name} — Architectural Concept Brochure</h1>
    <p>${PROJECT_CONFIG.location.area}, ${PROJECT_CONFIG.location.city}, ${PROJECT_CONFIG.location.state}</p>
    ${greeting}
    <p>${PROJECT_CONFIG.developer.philosophy}</p>
    <h2>Project Highlights (Illustrative)</h2>
    <ul>
      <li><strong>Configurations:</strong> ${PROJECT_CONFIG.highlights.configurations}</li>
      <li><strong>Development Type:</strong> ${PROJECT_CONFIG.highlights.projectType}</li>
      <li><strong>Towers & Scale:</strong> ${PROJECT_CONFIG.highlights.towers} across ${PROJECT_CONFIG.highlights.landArea}</li>
      <li><strong>Illustrative Possession:</strong> ${PROJECT_CONFIG.highlights.possessionTimeline}</li>
    </ul>
    <h2>Residences Summary (Sample Data)</h2>
    <table>
      <thead>
        <tr><th>Configuration</th><th>Carpet Area</th><th>Balcony</th><th>Layout</th><th>Sample Starting Price</th></tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    <p style="font-size:12px;color:#777B65;margin-top:8px;">*All prices and areas are illustrative sample figures for portfolio demonstration.</p>
    `
  );
}

export function generateFloorPlanHtml(config: ConfigurationItem): string {
  const roomRows = config.rooms
    .map(
      (r) => `<tr><td>${r.name}</td><td>${r.dimensionsFt}</td><td>${r.dimensionsM}</td><td>${r.areaSqFt} sq.ft.</td></tr>`
    )
    .join('');

  return wrapPrintableHtml(
    `${config.title} Floor Plan`,
    `
    <h1>${PROJECT_CONFIG.name} — ${config.title}</h1>
    <p>${config.subtitle}</p>
    <p><strong>Carpet Area:</strong> ${config.carpetAreaSqFt} sq.ft. | <strong>Balcony Area:</strong> ${config.balconyAreaSqFt} sq.ft. | <strong>Illustrative Price:</strong> ${formatINR(config.startingPriceINR)}</p>
    <h2>Indicative Room Dimensions (Not an Approved Architectural Drawing)</h2>
    <table>
      <thead><tr><th>Space</th><th>Dimensions (ft)</th><th>Dimensions (m)</th><th>Approx. Area</th></tr></thead>
      <tbody>${roomRows}</tbody>
    </table>
    <h2>Key Highlights</h2>
    <ul>${config.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
    `
  );
}

export function generateCostSheetHtml(): string {
  const costRows = SAMPLE_COST_COMPONENTS.map(
    (c) => `
      <tr>
        <td>${c.label}</td>
        <td>${formatINR(c.basePrice)}</td>
        <td>${formatINR(c.floorRisePerFloor)} / floor</td>
        <td>${formatINR(c.coveredParking)}</td>
        <td>${formatINR(c.clubAndInfra)}</td>
      </tr>`
  ).join('');

  const paymentRows = SAMPLE_PAYMENT_PLAN.map(
    (p) => `<tr><td>${p.stage}</td><td>${p.percentage}%</td><td>${p.illustrativeNote}</td></tr>`
  ).join('');

  return wrapPrintableHtml(
    'Sample Cost Sheet & Payment Plan',
    `
    <h1>${PROJECT_CONFIG.name} — Sample Cost Sheet & Payment Schedule</h1>
    <p>Illustrative financial breakdown for demonstration purposes only. Statutory taxes, stamp duty, and registration are excluded.</p>
    <h2>Configuration Cost Components (Illustrative)</h2>
    <table>
      <thead><tr><th>Configuration</th><th>Base Value</th><th>Floor Rise</th><th>Covered Parking</th><th>Club & Infra</th></tr></thead>
      <tbody>${costRows}</tbody>
    </table>
    <h2>Illustrative Construction-Linked Payment Plan</h2>
    <table>
      <thead><tr><th>Milestone</th><th>% Due</th><th>Notes</th></tr></thead>
      <tbody>${paymentRows}</tbody>
    </table>
    `
  );
}
