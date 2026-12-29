// The street at the top of the page. Each building stands for one document and opens it. The light comes from the
// left, so every building has a shaded right side.

const box = (x, y, w, h, fill, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
// `lit` windows take the marker's yellow while their document is open (style.css).
const panes = (xs, ys, w, h) =>
  ys.flatMap((y) => xs.map((x) => `${box(x, y, w, h, "currentColor", 'class="lit"')}${box(x, y + h, w, 3, "#0b1a4a", 'opacity=".25"')}`)).join("");
const door = (x, y, w, h, fill) => `${box(x, y, w, h, fill)}<circle cx="${x + w - 5}" cy="${y + h / 2}" r="1.8" fill="#ffd92e"/>`;
const tree = (x, y, r) =>
  `${box(x - 3, y, 6, 200 - y, "#6d3b22")}<circle cx="${x}" cy="${y}" r="${r}" fill="#1f8a5b"/><path d="M${x} ${y - r}a${r} ${r} 0 0 1 0 ${2 * r}a${r * 1.3} ${r * 1.3} 0 0 0 0 ${-2 * r}" fill="#146843"/>`;

const maple = [
  tree(20, 142, 22),
  box(38, 40, 134, 160, "#d8492f"), box(146, 40, 26, 160, "#b23420"),
  box(32, 30, 146, 12, "#fff3e0"), box(32, 42, 146, 4, "#8f2716"),
  box(120, 12, 18, 18, "#b23420"),
  panes([52, 84, 116], [60, 98], 20, 26), panes([52, 116], [138], 20, 26),
  box(78, 140, 34, 6, "#fff3e0"), door(82, 146, 26, 54, "#0f2a7a"),
].join("");

const harbor = [
  box(34, 0, 104, 200, "#fff7ec"), box(114, 0, 24, 200, "#e3d5c3"),
  box(138, 66, 42, 134, "#ff9d7d"), box(166, 66, 14, 134, "#e57c5b"),
  [18, 48, 78, 108, 138].map((y) => `${box(44, y, 60, 16, "currentColor", 'class="lit"')}${box(40, y + 16, 68, 7, "#12a5a0")}${box(40, y + 23, 68, 2, "#0b6f6c")}`).join(""),
  panes([146], [82, 112, 142], 14, 16),
  box(48, 172, 52, 28, "#0f2a7a"), box(73, 172, 2, 28, "#fff7ec"), box(42, 166, 64, 6, "#12a5a0"),
].join("");

const birch = [
  tree(178, 138, 20),
  box(118, 60, 16, 40, "#8f2716"),
  box(30, 112, 128, 88, "#fff7ec"), box(134, 112, 24, 88, "#e3d5c3"),
  shape("M18 116 94 50 170 116Z", "#26407f"), shape("M94 50 170 116H146L94 71Z", "#182c5f"),
  box(84, 80, 20, 18, "currentColor", 'class="lit"'),
  panes([44, 116], [136], 28, 26), box(56.5, 136, 3, 26, "#fff7ec"), box(128.5, 136, 3, 26, "#fff7ec"),
  door(82, 142, 26, 58, "#d8492f"), box(76, 196, 38, 4, "#b9a88f"),
].join("");

const alder = [
  box(40, 96, 116, 104, "#ffb52e"), box(134, 96, 22, 104, "#e8951a"),
  shape("M30 98 58 52H140L166 98Z", "#d8492f"), shape("M140 52 166 98H140L122 52Z", "#b23420"),
  panes([52, 112], [114], 20, 24), panes([112], [156], 20, 22),
  door(76, 146, 24, 54, "#0f2a7a"), box(70, 140, 36, 6, "#fff7ec"),
  box(12, 138, 4, 62, "#fff7ec"), box(12, 138, 40, 4, "#fff7ec"), box(20, 146, 34, 24, "#0f2a7a"),
  `<text x="37" y="162" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Overpass, sans-serif">SALE</text>`,
].join("");

const greenfield = [
  tree(182, 146, 18),
  box(24, 92, 146, 108, "#1b7f86"), box(148, 92, 22, 108, "#11636a"), box(18, 82, 158, 11, "#fff7ec"),
  box(34, 104, 108, 18, "#fff7ec"),
  `<text x="88" y="117" text-anchor="middle" font-size="12" font-weight="800" fill="#11636a" font-family="Overpass, sans-serif">GREENFIELD</text>`,
  `<path d="M32 126H146L152 142H26Z" fill="#fff7ec"/><path d="M54 126H76L74 142H48ZM98 126H121L125 142H98Z" fill="#d8492f"/>`,
  box(34, 146, 44, 40, "currentColor", 'class="lit"'), box(114, 146, 30, 40, "currentColor", 'class="lit"'),
  door(84, 146, 24, 54, "#0f2a7a"),
].join("");

const BUILDINGS = [
  { file: "lease_agreement_maple_court.pdf", place: "Maple Court", paper: "Lease", art: maple },
  { file: "building_rules_harbor_view.pdf", place: "Harbor View", paper: "Building rules", art: harbor },
  { file: "seller_disclosure_14_birch_lane.pdf", place: "14 Birch Lane", paper: "Seller disclosure", art: birch },
  { file: "listing_agreement_brightmoor.pdf", place: "77 Alder Way", paper: "Listing agreement", art: alder },
  { file: "tenant_faq_greenfield_properties.pdf", place: "Greenfield", paper: "Tenant FAQ", art: greenfield },
];

export const placeOf = (file) => BUILDINGS.find((building) => building.file === file).place;

export function buildStreet(street, onOpen) {
  // The art above is this file's own text, so it goes in as markup.
  street.innerHTML = BUILDINGS.map(({ file, place, paper, art }) =>
    `<button type="button" data-file="${file}"><svg viewBox="0 0 200 200" aria-hidden="true">${art}</svg><b>${place}</b><span>${paper}</span></button>`).join("");
  street.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) onOpen(button.dataset.file);
  });
  return (file) => {
    for (const button of street.children) {
      const open = button.dataset.file === file;
      if (open && button.getAttribute("aria-pressed") !== "true") {
        // Moves the street alone and never the page.
        street.scrollTo({ left: button.offsetLeft - (street.clientWidth - button.offsetWidth) / 2 });
      }
      button.setAttribute("aria-pressed", String(open));
    }
  };
}
