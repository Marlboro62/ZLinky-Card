/**
 * zlinky-card — « Carte ZLinky »
 *
 * Consommation du compteur Linky lue en direct par un LiXee ZLinky (Zigbee : ZHA ou Zigbee2MQTT),
 * d'après les statistiques de Home Assistant. Même présentation que la carte Enedis Linky New
 * (Marlboro62/content-card-linky-new), sans MyElectricalData ni Enedis.
 *
 * type: custom:zlinky-card
 * hc_entity: sensor.<index heures creuses>
 * hp_entity: sensor.<index heures pleines>      (ou base_entity: sensor.<index base>)
 * power_entity: sensor.<puissance apparente>     (facultatif)
 *
 * Prix : ceux du tableau Énergie de Home Assistant ; ceux saisis dans la carte (hc_price, hp_price, base_price) passent avant.
 *
 * © 2026 Marlboro62.
 */
(() => {
const CARD_VERSION = "0.1.25";
const LOGO_MAISON = "data:image/webp;base64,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";  // logo des cartes (maison, éclair, barres)

/* ---------------------------------------------------------------- données */

const MED = {
  /** "a,b,c" ou [a,b,c] -> tableau ; "-1" / -1 / "" -> null */
  list(value, kind = "num") {
    if (value === undefined || value === null) return [];
    const raw = Array.isArray(value) ? value : String(value).split(",");
    return raw.map((v) => {
      const s = String(v).trim();
      if (s === "" || s === "-1" || s === "null") return null;
      if (kind === "num") {
        const n = Number(s);
        return Number.isFinite(n) ? n : null;
      }
      if (kind === "bool") return s === "true";
      return s;
    });
  },

  /** "2026-10-05" -> date locale (new Date() la lirait en UTC) */
  date(value) {
    if (!value) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value).trim());
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  },

  num(value) {
    if (value === undefined || value === null || value === "") return null;
    const n = Number(value);
    return Number.isFinite(n) && n !== -1 ? n : null;
  },

  /** Construit la série des jours, du plus récent au plus ancien. */
  days(attr) {
    const dates = MED.list(attr.dailyweek, "str");
    const total = MED.list(attr.daily);
    const hc = MED.list(attr.dailyweek_HC);
    const hp = MED.list(attr.dailyweek_HP);
    const mp = MED.list(attr.dailyweek_MP);
    const mpTime = MED.list(attr.dailyweek_MP_time, "str");
    const mpOver = MED.list(attr.dailyweek_MP_over, "bool");
    const tempo = MED.list(attr.dailyweek_Tempo, "str");
    // Coût du jour calculé par MyElectricalData avec l'offre choisie sur le PDL (-1 : pas de prix HC/HP, ex. Tempo)
    const cost = MED.list(attr.dailyweek_cost);
    return dates.map((d, i) => {
      const h = hc[i] ?? null;
      const p = hp[i] ?? null;
      let t = total[i] ?? null;
      if (t === null && h !== null && p !== null) t = h + p;
      return {
        date: MED.date(d),
        total: t,
        hc: h,
        hp: p,
        mp: mp[i] ?? null,
        mpTime: MED.date(mpTime[i]),
        mpOver: mpOver[i] === true,
        tempo: tempo[i] ? tempo[i].toLowerCase() : null,
        offerCost: cost[i] ?? null,
      };
    });
  },

  /** Coût d'un jour à partir des prix Tempo publiés par MyElectricalData. */
  cost(day, prices) {
    if (!prices || day.hc === null || day.hp === null || !day.tempo) return null;
    const p = prices[day.tempo];
    if (!p || p.hc === null || p.hp === null) return null;
    return day.hc * p.hc + day.hp * p.hp;
  },

  /** Répartition HC/HP estimée d'un jour sans détail, d'après la part HP habituelle. */
  estimate(day, hpPct) {
    if (day.total === null || hpPct === null || hpPct < 0 || hpPct > 100) return null;
    const hp = (day.total * hpPct) / 100;
    return { hc: day.total - hp, hp };
  },

  /** Jours Tempo restants : quota - used (le champ remaining de MyElectricalData n'est pas fiable). */
  tempoLeft(info) {
    if (!info) return null;
    const out = {};
    for (const c of ["blue", "white", "red"]) {
      const d = info[`days_${c}_detail`];
      if (d && Number.isFinite(d.quota) && Number.isFinite(d.used)) {
        out[c] = { left: Math.max(0, d.quota - d.used), quota: d.quota };
      }
    }
    return Object.keys(out).length ? out : null;
  },
};

/* ------------------------------------------------------------- affichage */

const fmt = (n, digits = 1) =>
  n === null || n === undefined
    ? "—"
    : Number(n).toLocaleString("fr-FR", { minimumFractionDigits: digits, maximumFractionDigits: digits });

const euro = (n) =>
  n === null || n === undefined
    ? "—"
    : Number(n).toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

/** Échelle d'un graphique en barres : pas « rond » (1, 2, 2,5 ou 5 × 10ⁿ) donnant 3 ou 4 graduations,
 *  haut de l'échelle arrondi au pas. Sans échelle (show_scale: false), le haut reste juste au-dessus
 *  de la plus haute barre, comme avant. */
const chartScale = (dataMax, on, floor = 1) => {
  const m = Math.max(floor, dataMax || 0);
  if (!on) return { top: m * 1.08, ticks: [], gutter: "", grid: "" };
  const raw = m / 3.5;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw);
  const top = Math.ceil(m / step - 1e-9) * step;
  const ticks = [];
  for (let v = 0; v <= top + step / 2; v += step) ticks.push(v);
  const digits = Math.max(0, -Math.floor(Math.log10(step) + 1e-9) + (String(step / mag).includes(".") ? 1 : 0));
  return {
    top,
    ticks,
    // lignes horizontales dans le SVG (trait fin quel que soit l'étirement), étiquettes en HTML (texte non déformé)
    grid: ticks.slice(1).map((v) => `<line class="grid" x1="0" x2="100" y1="${100 - (v / top) * 100}" y2="${100 - (v / top) * 100}" vector-effect="non-scaling-stroke"/>`).join(""),
    gutter: `<div class="axis" aria-hidden="true">${ticks.map((v) => `<span style="top:${100 - (v / top) * 100}%">${fmt(v, digits)}</span>`).join("")}</div>`,
  };
};

const TEMPO = {
  blue: { label: "Bleu", cls: "t-blue" },
  white: { label: "Blanc", cls: "t-white" },
  red: { label: "Rouge", cls: "t-red" },
};

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/** Couleur choisie (hc_color, hp_color) : "#1e88e5", [r, g, b], rgb()/hsl(), var(--x) ou nom CSS.
 *  null si absente ou invalide (la couleur par défaut s'applique). */
const cssColor = (value) => {
  if (Array.isArray(value)) {
    const n = value.map(Number);
    return n.length === 3 && n.every(Number.isFinite) ? `rgb(${n.map((v) => Math.max(0, Math.min(255, Math.round(v)))).join(", ")})` : null;
  }
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v)) return v;
  if (/^(rgba?|hsla?)\([\d\s.,%/]+\)$/i.test(v) || /^var\(--[\w-]+\)$/.test(v) || /^[a-z]{3,20}$/i.test(v)) return v;
  return null;
};

/** Prix du kWh saisis dans la carte (hc_price + hp_price, ou base_price), en €/kWh ; null si non renseignés. */
const positivePrice = (v) => {
  const x = Number(typeof v === "string" ? v.replace(",", ".") : v);
  return Number.isFinite(x) && x > 0 ? x : null;
};
const manualPrices = (c) => {
  const n = positivePrice;
  const hc = n(c.hc_price), hp = n(c.hp_price), base = n(c.base_price);
  if (hc !== null && hp !== null) return { hc, hp, base };
  return base !== null ? { hc: null, hp: null, base } : null;
};
/** Coût d'un jour avec les prix saisis : HC et HP si connus, sinon prix Base sur le total. */
const manualCost = (d, p) => {
  if (p.hc !== null && d.hc !== null && d.hp !== null) return d.hc * p.hc + d.hp * p.hp;
  if (p.base !== null && d.total !== null) return d.total * p.base;
  return null;
};

/** Couleurs Tempo pour lesquelles on peut choisir des couleurs HC / HP propres (hc_blue_color … hp_red_color). */
const TEMPO_KEYS = ["blue", "white", "red"];
const hasTempoColors = (c) => TEMPO_KEYS.some((t) => cssColor(c[`hc_${t}_color`]) || cssColor(c[`hp_${t}_color`]));

/** Style à poser sur ha-card pour les couleurs HC / HP personnalisées (générales, puis par couleur Tempo).
 *  Le texte du détail mélange la couleur choisie avec celle du texte de la carte : même teinte,
 *  mais lisible même si la couleur est foncée. */
const hcHpStyle = (c) => {
  const vars = [];
  for (const t of ["", ...TEMPO_KEYS]) {
    for (const k of ["hc", "hp"]) {
      const col = cssColor(c[t ? `${k}_${t}_color` : `${k}_color`]);
      const v = t ? `--med-${k}-${t}` : `--med-${k}`;
      if (col) vars.push(`${v}: ${col}; ${v}-text: color-mix(in srgb, ${col} 65%, var(--med-text));`);
    }
  }
  const base = cssColor(c.base_color);
  if (base) vars.push(`--med-base: ${base};`);
  // Taille de la police : facteur appliqué à toutes les tailles en rem de la carte (100 % = taille d'origine)
  const fs = Number(c.font_size);
  if (Number.isFinite(fs) && fs >= 50 && fs <= 200 && fs !== 100) vars.push(`--fs: ${fs / 100};`);
  return vars.length ? ` style="${esc(vars.join(" "))}"` : "";
};

/** Conversions pour la roue de couleurs de l'éditeur (teinte 0-360, saturation et luminosité 0-1). */
const hsvToHex = (h, sat, val) => {
  const f = (n) => {
    const k = (n + h / 60) % 6;
    return Math.round(255 * (val - val * sat * Math.max(0, Math.min(k, 4 - k, 1))));
  };
  return "#" + [f(5), f(3), f(1)].map((x) => x.toString(16).padStart(2, "0")).join("");
};
const hexToHsv = (hex) => {
  let m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  if (!m && /^#?([0-9a-f]{3})$/i.test(hex || "")) m = [0, hex.replace("#", "").split("").map((x) => x + x).join("")];
  if (!m) return null;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  let h = 0;
  if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s: max ? d / max : 0, v: max };
};
/** "#1e88e5", [r, g, b] ou "rgb(...)" -> "#rrggbb" (pour la roue), sinon null */
const toHex = (value) => {
  const col = cssColor(value);
  if (!col) return null;
  if (/^#[0-9a-f]{6}$/i.test(col)) return col.toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(col)) return ("#" + col.slice(1).split("").map((x) => x + x).join("")).toLowerCase();
  const m = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(col);
  return m ? "#" + m.slice(1, 4).map((x) => Math.min(255, Number(x)).toString(16).padStart(2, "0")).join("") : null;
};

/** Le capteur des jours Tempo restants porte l'un de ces deux noms selon l'installation :
 *  celui de la configuration d'abord, puis les deux noms connus. */
const TEMPO_INFO_IDS = (configured) =>
  [...new Set([configured, "sensor.edf_tempo_info", "sensor.edf_tempo_tempo_info", "sensor.myelectricaldata_tempo_info"].filter(Boolean))];

/** Noms possibles des entités de l'export Home Assistant : Home Assistant les nomme d'après l'appareil
 *  (sensor.rte_tempo_today) ou, depuis 2025.10, d'après l'identifiant suggéré (sensor.myelectricaldata_tempo_today). */
const ENTITY_ALIASES = {
  tempo_today: ["sensor.rte_tempo_today", "sensor.myelectricaldata_tempo_today"],
  tempo_tomorrow: ["sensor.rte_tempo_tomorrow", "sensor.myelectricaldata_tempo_tomorrow"],
  ecowatt: ["sensor.rte_ecowatt_j0", "sensor.myelectricaldata_ecowatt_j0"],
};
const PRICE_PREFIXES = ["sensor.edf_tempo_price_", "sensor.myelectricaldata_tempo_price_", "sensor.linky_tic_prix_", "sensor.tempo_prix_"];
/** Couleurs Tempo en français : l'app Linky TIC nomme ses prix sensor.linky_tic_prix_bleu_hc, etc. */
const TEMPO_FR = { blue: "bleu", white: "blanc", red: "rouge" };
/** Capteur de prix d'un poste Tempo : nom anglais (…blue_hc) s'il existe, sinon français (…bleu_hc). */
const priceId = (states, pre, col, h) => {
  if (!pre) return "";
  const en = `${pre}${col}_${h}`;
  if (states?.[en]) return en;
  const fr = `${pre}${TEMPO_FR[col] || col}_${h}`;
  return states?.[fr] ? fr : en;
};

/** Remplace une entité introuvable par son autre nom, s'il existe. L'éditeur visuel enregistre aussi les valeurs
 *  par défaut : seule l'existence de l'entité compte, une entité choisie qui existe n'est jamais remplacée. */
const withAliases = (config, hass) => {
  const states = hass?.states || {};
  const out = { ...config };
  for (const [key, ids] of Object.entries(ENTITY_ALIASES)) {
    if (key in out && !states[out[key]]) out[key] = ids.find((id) => states[id]) || out[key];
  }
  const hasPrices = (p) => !!states[priceId(states, p, "blue", "hc")];
  if ("price_prefix" in out && !hasPrices(out.price_prefix)) {
    out.price_prefix = PRICE_PREFIXES.find(hasPrices) || out.price_prefix;
  }
  return out;
};

/** Compteur triphasé (Zigbee2MQTT : SINSTS1 à 3, IRMS1 à 3, URMS1 à 3, SMAXSN1 à 3 ; ZHA : …_ph_b, …_ph_c).
 *  Les phases 2 et 3 sont trouvées à côté du capteur choisi : « …1 » devient « …2 » et « …3 », sinon « _ph_b »
 *  et « _ph_c ». Si la puissance choisie est celle de la phase 1 (SINSTS1) et que le total (SINSTS) existe,
 *  la carte prend le total. config._phases : les trois capteurs de chaque mesure, seulement en triphasé. */
const zlPhases = (config, hass) => {
  const states = hass?.states || {};
  if (config.three_phase === false) return config;
  const sib = (id, n) => {
    if (!id) return "";
    const a = /1$/.test(id) ? id.replace(/1$/, String(n)) : "";
    const b = `${id}_ph_${"abc"[n - 1]}`;
    return states[a] ? a : states[b] ? b : "";
  };
  const three = (id) => (id && states[id] && sib(id, 2) && sib(id, 3) ? [id, sib(id, 2), sib(id, 3)] : null);
  const out = { ...config };
  const phases = {};
  phases.power = three(out.power_entity);
  if (phases.power && /sinsts1$/i.test(out.power_entity)) {
    const total = out.power_entity.replace(/1$/, "");
    if (states[total]) out.power_entity = total;
  }
  phases.current = three(out.current_entity);
  phases.voltage = three(out.voltage_entity);
  phases.max = three(out.max_power_entity);
  if (Object.values(phases).some(Boolean)) out._phases = phases;
  return out;
};

/** Classe de thème de la carte :
 *  v2   : style MyElectricalData, toujours bleu nuit ;
 *  auto : style MyElectricalData, bleu nuit si Home Assistant est en mode sombre, clair sinon ;
 *  ha   : couleurs du thème Home Assistant (clair ou sombre). */
const themeClass = (theme, hass) => {
  const light = hass?.themes?.darkMode === false;
  if (theme === "ha") return `th-ha${light ? " light" : ""}`;
  if (theme === "auto") return `th-v2${light ? " light" : ""}`;
  return "th-v2";
};

const DEFAULTS = {
  title: "Linky",
  days: 14,
  subscribed_power: null,
  tempo_today: "sensor.rte_tempo_today",
  tempo_tomorrow: "sensor.rte_tempo_tomorrow",
  tempo_info: "sensor.edf_tempo_info",
  price_prefix: "sensor.edf_tempo_price_",
  ecowatt: "sensor.rte_ecowatt_j0",
  show_cost: true,
  theme: "v2",
  show_pdl: true,
  show_tempo: true,
  show_ecowatt: true,
  show_week: false,
  show_power: true,
  tiles_horizontal: false,
  font_size: 100,
};

/** Couleurs HC / HP réglables (éditeur visuel : roue de couleurs) */
const HC_HP_COLORS = [
  { key: "hc_color", label: "Couleur des heures creuses (HC)", def: "#4a7bd8" },
  { key: "hp_color", label: "Couleur des heures pleines (HP)", def: "#d27333" },
  { key: "base_color", label: "Couleur des barres en Base (sans HC/HP)", def: "#4a7bd8" },
  // Barre HC / HP du jour, en haut de la carte : deux couleurs au choix, quelle que soit la couleur Tempo
  { key: "bar_hc_color", label: "Barre du jour : heures creuses", fallback: "hc_color", hint: "couleur HC, ou celle du jour Tempo" },
  { key: "bar_hp_color", label: "Barre du jour : heures pleines", fallback: "hp_color", hint: "couleur HP, ou celle du jour Tempo" },
  // Couleurs selon la couleur Tempo du jour : sans réglage, celles des heures creuses / pleines ci-dessus
  ...["blue", "white", "red"].flatMap((t) =>
    ["hc", "hp"].map((k) => ({
      key: `${k}_${t}_color`,
      label: `${k.toUpperCase()} · jour ${{ blue: "Bleu", white: "Blanc", red: "Rouge" }[t]}`,
      group: "tempo",
      fallback: `${k}_color`,
    })),
  ),
];

/** Présentation de la carte Enedis Linky New (content-card-linky-new), reprise telle quelle. */
class LinkyLook extends HTMLElement {
  static getConfigElement() {
    return document.createElement("content-card-linky-new-editor");
  }

  static getStubConfig(hass) {
    const e = Object.keys(hass?.states || {}).find((id) => /^sensor\.linky_\d+_consumption$/.test(id));
    return { entity: e || "sensor.linky_<pdl>_consumption" };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("Indiquez l'entité de consommation (sensor.linky_<pdl>_consumption).");
    this._config = { ...DEFAULTS, ...config, days: Number(config.days || DEFAULTS.days) };
    this._baseConfig = this._config;
    this._selected = 0;
    this._sig = null;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (ev) => {
        const t = ev.target.closest("[data-i]");
        if (!t) return;
        this._selected = Number(t.dataset.i);
        this._render(true);
      });
    }
    this._render(true);
  }

  set hass(hass) {
    this._hass = hass;
    if (this._baseConfig) this._config = withAliases(this._baseConfig, hass);
    this._render(false);
  }

  getCardSize() {
    return 7;
  }

  _state(id) {
    return id ? this._hass?.states?.[id] : undefined;
  }

  /** Ne redessine que si une entité utilisée a changé. */
  _signature() {
    const c = this._config;
    const ids = [c.entity, c.tempo_today, c.tempo_tomorrow, c.ecowatt, ...TEMPO_INFO_IDS(c.tempo_info)];
    for (const col of ["blue", "white", "red"]) for (const h of ["hc", "hp"]) ids.push(priceId(this._hass?.states, c.price_prefix, col, h));
    return `${c.theme}|${this._hass?.themes?.darkMode}|` + ids.map((id) => this._state(id)?.last_updated || "-").join("|");
  }

  _prices() {
    const c = this._config;
    const out = {};
    let any = false;
    for (const col of ["blue", "white", "red"]) {
      out[col] = {};
      for (const h of ["hc", "hp"]) {
        const v = MED.num(this._state(priceId(this._hass?.states, c.price_prefix, col, h))?.state);
        out[col][h] = v;
        if (v !== null) any = true;
      }
    }
    return any ? out : null;
  }

  _render(force) {
    if (!this._config || !this._hass || !this.shadowRoot) return;
    const sig = this._signature();
    if (!force && sig === this._sig) return;
    this._sig = sig;

    const c = this._config;
    const mode = themeClass(c.theme, this._hass);
    const main = this._state(c.entity);
    if (!main) {
      this.shadowRoot.innerHTML = `${STYLE}<ha-card class="${mode}"><div class="empty">
        <strong>Entité introuvable : ${esc(c.entity)}</strong>
        <span>Activez l'export Home Assistant dans l'interface MyElectricalData, puis choisissez le capteur
        <code>sensor.linky_&lt;pdl&gt;_consumption</code> dans la configuration de la carte.</span></div></ha-card>`;
      return;
    }

    const a = main.attributes || {};
    const all = MED.days(a);
    // Sans Tempo (show_tempo: false), les prix Tempo ne servent pas au calcul du coût
    const prices = c.show_cost && c.show_tempo !== false ? this._prices() : null;
    const hpPct = MED.num(a.peak_offpeak_percent);
    // Source du coût, par priorité :
    // 1. prix saisis dans la carte (contrat dont les prix ne sont pas dans MyElectricalData) ;
    // 2. offre avec prix HC/HP (Base, HC/HP, Zen Fixe…) : coûts de MyElectricalData, au prix de cette offre ;
    // 3. sinon (Tempo) : calcul de la carte avec les prix Tempo du jour.
    const manual = c.show_cost ? manualPrices(c) : null;
    const offerPriced = !manual && c.show_cost && all.some((d) => d.offerCost !== null);
    // Contrat Base : aucun jour avec un détail HC/HP. Les barres prennent base_color au lieu du gris
    // des jours en attente, et rien n'annonce un détail HC/HP qui ne viendra jamais.
    const base = all.some((d) => d.total !== null) && !all.some((d) => d.hc !== null && d.hp !== null);
    this._base = base;
    all.forEach((d) => {
      d.est = !base && (d.hc === null || d.hp === null) ? MED.estimate(d, hpPct) : null;
      if (manual) {
        d.cost = manualCost(d, manual);
        d.costEst = d.cost === null && d.est ? manualCost({ ...d, ...d.est }, manual) : null;
        return;
      }
      d.cost = offerPriced ? d.offerCost : MED.cost(d, prices);
      d.costEst = !offerPriced && d.cost === null && d.est ? MED.cost({ ...d, ...d.est }, prices) : null;
    });
    this._offerPriced = offerPriced;
    this._manualPriced = !!manual;
    // Abonnement mensuel saisi : ajouté à chaque jour, au prorata des jours du mois (18,36 € en octobre : 0,59 €/jour)
    const sub = c.show_cost ? positivePrice(c.subscription_price) : null;
    this._subscription = sub;
    if (sub !== null) {
      all.forEach((d) => {
        if (!d.date) return;
        d.sub = sub / new Date(d.date.getFullYear(), d.date.getMonth() + 1, 0).getDate();
        if (d.cost !== null) d.cost += d.sub;
        if (d.costEst !== null) d.costEst += d.sub;
      });
    }

    const shown = all.slice(0, Math.max(1, Math.min(c.days, all.length)));
    if (this._selected >= shown.length) this._selected = 0;

    const pdl = (c.entity.match(/linky_(\d+)_/) || [])[1];

    this.shadowRoot.innerHTML = `${STYLE}<ha-card class="${mode}"${hcHpStyle(c)}>
      ${this._header(pdl)}
      ${this._hero(all[0], a, prices)}
      ${this._tiles(a, all)}
      ${this._chart(shown)}
      ${this._selected > 0 ? this._detail(shown[this._selected]) : ""}
      ${c.show_power !== false ? this._power(shown) : ""}
      ${this._ecowatt()}
      ${this._footer(all, prices, hpPct)}
    </ha-card>`;
  }

  /* ---------------------------------------------------------- en-tête */

  _pill(entity, label) {
    const st = this._state(entity);
    const key = st ? String(st.state).toLowerCase() : null;
    const t = TEMPO[key];
    return `<div class="pill ${t ? t.cls : "t-none"}" title="${esc(entity)}">
      <span class="dot"></span><span class="pill-l">${label}</span>
      <span class="pill-v">${t ? t.label : "Non publié"}</span></div>`;
  }

  _header(pdl, sub = "", right = "") {
    const c = this._config;
    const showTempo = c.show_tempo !== false;
    const info = TEMPO_INFO_IDS(c.tempo_info).map((id) => this._state(id)).find(Boolean);
    const left = showTempo ? MED.tempoLeft(info?.attributes) : null;
    const quotas = left
      ? `<div class="quotas">${["blue", "white", "red"]
          .filter((k) => left[k])
          .map((k) => `<span class="quota ${TEMPO[k].cls}"><span class="dot"></span>${left[k].left}<small>/${left[k].quota}</small></span>`)
          .join("")}<span class="quota-l">jours restants</span></div>`
      : "";
    return `<header>
      <div class="brand">
        <svg viewBox="0 0 32 32" aria-hidden="true"><image href="${LOGO_MAISON}" width="32" height="32"/></svg>
        <div><div class="title">${esc(c.title)}</div>${pdl && c.show_pdl !== false ? `<div class="sub">PDL ${pdl}</div>` : sub ? `<div class="sub">${sub}</div>` : ""}</div>
      </div>
      ${showTempo ? `<div class="tempo">${this._pill(c.tempo_today, "Aujourd'hui")}${this._pill(c.tempo_tomorrow, "Demain")}</div>` : right}
    </header>${quotas}`;
  }

  /* ------------------------------------------------------------- hier */

  _hero(day, a, prices) {
    if (!day) return "";
    const total = MED.num(a.yesterday) ?? day.total;
    const evo = MED.num(a.yesterday_evolution);
    const split = day.hc !== null && day.hp !== null && day.hc + day.hp > 0;
    const hcPct = split ? (day.hc / (day.hc + day.hp)) * 100 : 0;
    const when = day.date ? day.date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) : "Hier";
    return `<section class="hero">
      <div>
        <div class="hero-l">${esc(cap(when))}</div>
        <div class="hero-v">${fmt(total, 2)}<span>kWh</span></div>
        ${evo !== null ? `<div class="evo ${evo > 0 ? "up" : "down"}">${evo > 0 ? "+" : ""}${fmt(evo, 1)} % par rapport à la veille</div>` : ""}
      </div>
      <div class="hero-r">
        ${
          !this._config.show_cost
            ? ""
            : day.cost !== null
            ? `<div class="cost">${euro(day.cost)}</div><div class="cost-l">coût de la journée${day.sub ? `, dont abonnement ${euro(day.sub)}` : ""}</div>`
            : day.costEst !== null
              ? `<div class="cost est">≈ ${euro(day.costEst)}</div><div class="cost-l">coût estimé, en attendant le détail HC/HP</div>`
              : `<div class="cost none">—</div><div class="cost-l">${this._base ? "coût indisponible pour ce jour" : this._manualPriced || this._offerPriced || (prices && (day.hc === null || day.hp === null)) ? "coût disponible avec le détail HC/HP" : !prices ? "prix Tempo introuvables" : "couleur Tempo du jour inconnue"}</div>`
        }
        ${day.mp !== null ? `<div class="hero-p">Pic ${fmt(day.mp, 2)} kVA${day.mpTime ? ` à ${day.mpTime.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}` : ""}</div>` : ""}
      </div>
      ${
        split
          ? `<div class="split${TEMPO[day.tempo] ? ` tb-${day.tempo}` : ""}"><div class="bar"><i class="hc" style="width:${hcPct}%"></i><i class="hp" style="width:${100 - hcPct}%"></i></div>
             <div class="split-l"><span class="k-hc">Heures creuses ${fmt(day.hc, 2)} kWh</span><span class="k-hp">Heures pleines ${fmt(day.hp, 2)} kWh</span></div></div>`
          : this._base ? "" : `<div class="split wait">Détail heures creuses / heures pleines pas encore publié par Enedis</div>`
      }
    </section>`;
  }

  /* ------------------------------------------------------------ tuiles */

  _tile(label, value, unit, evo, note, evoSuffix = "") {
    const e = MED.num(evo);
    return `<div class="tile">
      <div class="tile-l">${cap(label)}</div>
      <div class="tile-v">${value}<span>${unit}</span></div>
      ${e !== null ? `<div class="evo ${e > 0 ? "up" : "down"}">${e > 0 ? "+" : ""}${fmt(e, 1)} %${evoSuffix}</div>` : ""}
      ${note ? `<div class="tile-n">${note}</div>` : ""}
    </div>`;
  }

  _tiles(a, all) {
    const now = new Date();
    const month = (offset, year = 0) =>
      new Date(now.getFullYear() + year, now.getMonth() + offset, 1).toLocaleDateString("fr-FR", { month: "long", year: year ? "numeric" : undefined });
    const cm = MED.num(a.current_month);
    const cmLy = MED.num(a.current_month_last_year);
    const lm = MED.num(a.last_month);
    const lmLy = MED.num(a.last_month_last_year);
    const cy = MED.num(a.current_year);
    const cyLy = MED.num(a.current_year_last_year);
    const hp = MED.num(a.peak_offpeak_percent);
    // Projection fin de mois : comparer 5 jours à un mois complet n'a pas de sens.
    const last = all.find((d) => d.total !== null && d.date);
    let proj = null;
    if (cm !== null && last && last.date.getMonth() === now.getMonth() && last.date.getFullYear() === now.getFullYear()) {
      const done = last.date.getDate();
      const len = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      if (done >= 3) proj = (cm / done) * len;
    }
    const cmEvo = proj !== null && cmLy ? ((proj - cmLy) / cmLy) * 100 : null;
    const cmNote = [
      proj !== null ? `Projection : ${fmt(proj, 0)} kWh` : "",
      cmLy !== null ? `${cap(month(0, -1))} : ${fmt(cmLy, 0)} kWh` : "",
    ].filter(Boolean).join("<br>");
    const week = this._config.show_week ? this._weekTiles(a, all) : "";
    const curMonth = this._tile(`${month(0)} en cours`, fmt(cm, 0), "kWh", cmEvo, cmNote, cmEvo !== null ? " sur projection" : "");
    const lastMonth = this._tile(month(-1), fmt(lm, 0), "kWh", a.monthly_evolution, lmLy !== null ? `${cap(month(-1, -1))} : ${fmt(lmLy, 0)} kWh` : "");
    const year = this._tile(`Année ${now.getFullYear()}`, fmt(cy, 0), "kWh", a.yearly_evolution, cyLy !== null ? `À date en ${now.getFullYear() - 1} : ${fmt(cyLy, 0)} kWh` : "");
    const share = this._base ? this._baseAvgTile(all) : this._tile("Part heures pleines", fmt(hp, 1), "%", null, "de la consommation");
    // Disposition horizontale (avec la semaine) : 3 colonnes de 2 cases, de la plus courte période à la plus longue,
    // semaine | mois | année (en cours en haut, précédente en bas)
    if (week && this._config.tiles_horizontal) {
      return `<section class="tiles six h3">${week}${curMonth}${lastMonth}${year}${share}</section>`;
    }
    return `<section class="tiles${week ? " six" : ""}">${week}${curMonth}${lastMonth}${year}${share}</section>`;
  }

  /** Contrat Base : la part d'heures pleines n'a pas de sens, la tuile donne la moyenne par jour sur 30 jours. */
  _baseAvgTile(all) {
    const last = all.filter((d) => d.total !== null).slice(0, 30);
    const avg = last.length ? last.reduce((t, d) => t + d.total, 0) / last.length : null;
    return this._tile("Moyenne par jour", fmt(avg, 2), "kWh", null, last.length ? `sur les ${last.length} derniers jours` : "");
  }

  /* ---------------------------------------------------------- graphique */

  /** Barres par jour. opts (graphique de la période choisie) : key (nom du graphique et de ses bulles), head (titre),
   *  index (rang du jour dans l'historique complet), months (une barre par mois, clic = ce mois). */
  _chart(days, opts = {}) {
    const key = opts.key || "d", months = !!opts.months;
    const chrono = days.map((d, i) => ({ ...d, i: months ? -1 : opts.index ? opts.index(d, i) : i })).reverse();
    const n = chrono.length;
    const scale = chartScale(Math.max(0, ...chrono.map((d) => d.total || 0)), this._config.show_scale !== false);
    const max = scale.top;
    const H = 100;
    const slot = 100 / n;
    const w = slot * 0.62;
    // Tempo : barres découpées par index réel (la nuit appartient au jour Tempo de la veille), sauf chart_split: false
    const segsOf = (d) => (this._daySegments ? this._daySegments(d) : null);
    const split = !this._base && chrono.some((d) => segsOf(d));
    const showTempo = this._config.show_tempo !== false;
    const tips = [];
    const bars = chrono
      .map((d, k) => {
        const x = k * slot + (slot - w) / 2;
        const tb = TEMPO[d.tempo] ? ` tb-${d.tempo}` : "";
        const sel = !opts.key && d.i === this._selected ? `<rect class="sel" x="${k * slot}" y="0" width="${slot}" height="${H}"/>` : "";
        const segs = split ? segsOf(d) : null;
        const tip = this._dayTip(d, segs, showTempo, d.total !== null ? 100 - (d.total / max) * 100 : 100);
        if (months) tip.title = cap(d.date.toLocaleDateString("fr-FR", { month: "long", year: "numeric" }));
        tips.push(tip);
        let body = "";
        if (segs) {
          let y = H;
          body = segs.map((s) => {
            const h = (s.v / max) * H;
            y -= h;
            return `<rect class="${s.kind}${s.color ? ` tb-${s.color}` : ""}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
          }).join("");
        } else if (d.hc !== null && d.hp !== null) {
          const hHc = (d.hc / max) * H;
          const hHp = (d.hp / max) * H;
          body = `<rect class="hc${tb}" x="${x}" y="${H - hHc}" width="${w}" height="${hHc}"/>
                  <rect class="hp${tb}" x="${x}" y="${H - hHc - hHp}" width="${w}" height="${hHp}"/>`;
        } else if (d.est) {
          const hHc = (d.est.hc / max) * H;
          const hHp = (d.est.hp / max) * H;
          body = `<g class="est">
                  <rect class="hc${tb}" x="${x}" y="${H - hHc}" width="${w}" height="${hHc}"/>
                  <rect class="hp${tb}" x="${x}" y="${H - hHc - hHp}" width="${w}" height="${hHp}"/></g>`;
        } else if (d.total !== null) {
          const h = (d.total / max) * H;
          body = `<rect class="${this._base ? "base" : "partial"}" x="${x}" y="${H - h}" width="${w}" height="${h}"/>`;
        }
        const go = months ? `data-mo="${ZL.key(d.date)}"` : `data-i="${d.i}"`;
        return `${sel}${body}<rect class="hit" ${go} data-tip="${key}:${k}" x="${k * slot}" y="0" width="${slot}" height="${H}"/>`;
      })
      .join("");
    const tc = !months && this._config.temperature_entity && this._stats?.temps ? tempCurve(this._stats.temps, chrono, slot, H) : null;
    if (tc) tips.forEach((t, k) => { if (tc.at[k]) t.temp = tempText(tc.at[k]); });
    this._tips = { ...(this._tips || {}), [key]: tips };
    // total au-dessus de chaque barre : affiché seulement si les barres sont assez larges (mesuré après l'affichage)
    const totals = this._config.chart_totals !== false
      ? chrono.map((d, k) => (d.total !== null && d.total > 0
        ? `<span class="tot" style="left:${(k + 0.5) * slot}%;top:${100 - (d.total / max) * 100}%">${fmt(d.total, d.total < 10 ? 1 : 0)}</span>` : "")).join("")
      : "";
    const labels = chrono
      .map((d) => {
        const t = showTempo ? TEMPO[d.tempo] : null;
        if (months) {
          return `<button class="day" data-mo="${ZL.key(d.date)}" title="${esc(cap(d.date.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })))}">
          <span>${d.date.toLocaleDateString("fr-FR", { month: n > 6 ? "narrow" : "short" }).replace(".", "")}</span><b>${String(d.date.getFullYear()).slice(2)}</b></button>`;
        }
        const name = d.date ? d.date.toLocaleDateString("fr-FR", { weekday: n > 14 ? "narrow" : "short" }).replace(".", "") : "";
        const num = d.date ? d.date.getDate() : "";
        return `<button class="day ${t ? t.cls : ""} ${!opts.key && d.i === this._selected ? "on" : ""}" data-i="${d.i}" title="${t ? `Jour ${t.label.toLowerCase()}` : ""}">
          <span>${name}</span><b>${num}</b>${showTempo ? '<i class="dot"></i>' : ""}</button>`;
      })
      .join("");
    // Couleurs Tempo réglées : une paire HC / HP par couleur Tempo présente sur la période
    let legend = this._base ? '<i class="k-base"></i>Base' : '<i class="k-hc"></i>HC<i class="k-hp"></i>HP';
    if (!this._base && (split || hasTempoColors(this._config))) {
      // barres découpées : couleurs des index qui ont tourné ; sinon couleurs Tempo des jours
      const present = split
        ? TEMPO_KEYS.filter((t) => chrono.some((d) => (segsOf(d) || []).some((s) => s.color === t)))
        : TEMPO_KEYS.filter((t) => chrono.some((d) => d.tempo === t));
      const others = !split && chrono.some((d) => !TEMPO[d.tempo] && (d.hc !== null || d.est));
      legend = `<span class="legend-t">HC / HP</span>${present.map((t) => `<i class="k-hc tb-${t}"></i><i class="k-hp tb-${t} pair"></i>${TEMPO[t].label}`).join("")}${
        others ? '<i class="k-hc"></i><i class="k-hp pair"></i>Autres' : ""}`;
    }
    return `<section class="chart${scale.gutter ? " scaled" : ""}${split ? " by-index" : ""}">
      <div class="chart-h"><span class="zl-range-w">${opts.head ?? this._rangePicker(n)}${scale.gutter ? " · kWh" : ""}</span>
        <span class="legend">${legend}${tc ? tc.legend : ""}</span></div>
      <div class="plot" data-chart="${key}" data-n="${n}">${scale.gutter}<svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" role="img" aria-label="${opts.head ? `Consommation, ${months ? "mois" : "jour"} par ${months ? "mois" : "jour"}` : `Consommation des ${n} derniers jours`}">${scale.grid}${bars}${tc ? tc.path : ""}</svg>${totals}<div class="tip" hidden></div></div>
      <div class="days" style="grid-template-columns:repeat(${n},1fr)">${labels}</div>
    </section>`;
  }

  /** Contenu de la bulle d'un jour : index qui ont tourné (découpage réel en Tempo), total et coût. */
  _dayTip(d, segs, showTempo, top) {
    const t = showTempo ? TEMPO[d.tempo] : null;
    const title = d.date ? cap(d.date.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" })) : "";
    let lines = [];
    if (segs) {
      lines = segs.map((s) => ({ cls: `k-${s.kind}${s.color ? ` tb-${s.color}` : ""}`, label: `${s.color ? `${TEMPO[s.color].label} ` : ""}${s.kind.toUpperCase()}`, v: s.v }));
    } else if (d.hc !== null && d.hp !== null) {
      const tb = TEMPO[d.tempo] ? ` tb-${d.tempo}` : "";
      lines = [{ cls: `k-hc${tb}`, label: "Heures creuses", v: d.hc }, { cls: `k-hp${tb}`, label: "Heures pleines", v: d.hp }];
    } else if (d.est) {
      lines = [{ cls: "k-hc", label: "Heures creuses (estimé)", v: d.est.hc }, { cls: "k-hp", label: "Heures pleines (estimé)", v: d.est.hp }];
    }
    const cost = d.cost !== null && d.cost !== undefined ? euro(d.cost) : d.costEst !== null && d.costEst !== undefined ? `≈ ${euro(d.costEst)}` : "";
    return { title: `${title}${t ? ` · ${t.label}` : ""}${d.today ? " · en cours" : ""}`, lines, total: d.total, cost, top };
  }

  /** Bulle des graphiques : au survol de la souris, ou au toucher (elle reste jusqu'au toucher suivant). */
  _tipHtml(t) {
    // une seule ligne sans coût : le total la répèterait, il est omis (bulle plus courte sur un téléphone)
    const showTotal = t.total !== null && t.total !== undefined && (t.lines.length !== 1 || t.cost);
    return `<b>${esc(t.title)}</b>${t.lines.map((l) => `<span><i class="sw ${l.cls}"></i>${esc(l.label)}<em>${fmt(l.v, 2)} kWh</em></span>`).join("")}
      ${showTotal ? `<span class="tip-t">Total<em>${fmt(t.total, 2)} kWh${t.cost ? ` · ${t.cost}` : ""}</em></span>` : ""}
      ${t.temp ? `<span class="tip-t"><i class="sw k-tmp"></i>Température<em>${esc(t.temp)}</em></span>` : ""}
      ${(t.extra || []).map((l, i) => `<span${i ? "" : ' class="tip-t"'}><i class="sw k-pw"></i>${esc(l.label)}<em>${esc(l.txt)}</em></span>`).join("")}`;
  }

  _showTip(key) {
    const [chart, k] = String(key || "").split(":");
    const plot = this.shadowRoot?.querySelector(`.plot[data-chart="${chart}"]`);
    const data = this._tips?.[chart]?.[Number(k)];
    const tip = plot?.querySelector(".tip");
    if (!plot || !data || !tip) { this._hideTip(); return; }
    this.shadowRoot.querySelectorAll(".tip").forEach((el) => { if (el !== tip) el.hidden = true; });
    tip.innerHTML = this._tipHtml(data);
    tip.hidden = false;
    // placement : à côté de la barre (à droite s'il y a la place, sinon à gauche), en haut du graphique.
    // Si elle ne tient d'aucun côté (téléphone), au-dessus du graphique, sur la ligne du titre : elle ne cache
    // alors aucune barre, ni celle qui a été touchée.
    const n = Number(plot.dataset.n) || 1;
    const svg = plot.querySelector("svg");
    const pw = svg.clientWidth, ph = svg.clientHeight;
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    const slot = pw / n, gap = 6;
    const right = (Number(k) + 1) * slot + gap, leftSide = Number(k) * slot - gap - tw;
    const side = right + tw <= pw ? right : leftSide >= 0 ? leftSide : null;
    const x = side ?? Math.max(0, Math.min(pw - tw, (Number(k) + 0.5) * slot - tw / 2));
    tip.style.left = `${x}px`;
    tip.style.top = `${side !== null ? Math.max(0, Math.min(4, ph - th)) : -(th + gap)}px`;
    this._tipKey = key;
  }

  _hideTip() {
    this.shadowRoot?.querySelectorAll(".tip").forEach((el) => { el.hidden = true; });
    this._tipKey = null;
    this._tipPinned = false;
  }

  /** Remplace le contenu en gardant l'élément ha-card : recréé, il resterait vide un instant (hauteur nulle) et la page
   *  remonterait quand on l'a fait défiler vers le bas. */
  _paint(html) {
    const root = this.shadowRoot, tpl = document.createElement("template");
    tpl.innerHTML = html;
    const next = tpl.content.querySelector("ha-card"), card = root.querySelector("ha-card");
    const head = [...tpl.content.querySelectorAll("style")].filter((x) => !next?.contains(x)).map((x) => x.textContent).join("");
    if (!next || !card || head !== this._paintHead) {
      this._paintHead = head;
      root.innerHTML = html;
      return;
    }
    card.className = next.className;
    card.style.cssText = next.style.cssText;
    card.innerHTML = next.innerHTML;
  }

  /** Après chaque affichage : la bulle ouverte reste ouverte, totaux selon la largeur des barres. */
  _afterRender() {
    // état connu remis sans rien mesurer : la hauteur de la carte ne varie pas d'un affichage à l'autre
    this.shadowRoot?.querySelectorAll('.plot[data-chart="d"], .plot[data-chart="p"]').forEach((plot) => plot.classList.toggle("tot-on", !!this._totOn?.[plot.dataset.chart]));
    // mesures juste avant l'image suivante : faites tout de suite, elles calculeraient la page pendant que les éléments
    // de Home Assistant sont encore vides, et le navigateur remonterait le défilement
    cancelAnimationFrame(this._measure);
    this._measure = requestAnimationFrame(() => {
      if (this._tipKey) { const pinned = this._tipPinned; this._showTip(this._tipKey); this._tipPinned = pinned; }
      this._fitTotals();
    });
    if (!this._resizeObs && typeof ResizeObserver !== "undefined") {
      this._resizeObs = new ResizeObserver(() => this._fitTotals());
      this._resizeObs.observe(this);
    }
  }

  /** Totaux au-dessus des barres : seulement si une barre fait au moins 26 px de large (7 jours sur un téléphone). */
  _fitTotals() {
    this.shadowRoot?.querySelectorAll('.plot[data-chart="d"], .plot[data-chart="p"]').forEach((plot) => {
      const svg = plot.querySelector("svg");
      const slot = svg ? svg.clientWidth / (Number(plot.dataset.n) || 1) : 0;
      if (!slot) return; // carte masquée : on garde le dernier état mesuré
      this._totOn = { ...this._totOn, [plot.dataset.chart]: slot >= 26 };
      plot.classList.toggle("tot-on", slot >= 26);
    });
  }

  /** Écoute de la souris et du doigt pour les bulles (une seule fois par carte). */
  _bindTips() {
    if (this._tipsBound || !this.shadowRoot) return;
    this._tipsBound = true;
    const root = this.shadowRoot;
    root.addEventListener("pointermove", (ev) => {
      if (ev.pointerType !== "mouse") return;
      const hit = ev.target.closest?.("[data-tip]");
      if (hit) { if (hit.dataset.tip !== this._tipKey || this._tipPinned) { this._tipPinned = false; this._showTip(hit.dataset.tip); } }
      else if (this._tipKey && !this._tipPinned && !ev.target.closest?.(".tip")) this._hideTip();
    });
    this.addEventListener("pointerleave", () => { if (!this._tipPinned) this._hideTip(); });
    root.addEventListener("pointerdown", (ev) => {
      if (ev.pointerType === "mouse") return;
      const hit = ev.target.closest?.("[data-tip]");
      if (hit) { this._showTip(hit.dataset.tip); this._tipPinned = true; }
      else if (!ev.target.closest?.(".tip")) this._hideTip();
    });
  }

  _detail(d) {
    if (!d || !d.date) return "";
    const when = d.date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    const t = this._config.show_tempo !== false ? TEMPO[d.tempo] : null;
    const parts = [`<b>${fmt(d.total, 2)} kWh</b>`];
    if (d.hc !== null && d.hp !== null) parts.push(`HC ${fmt(d.hc, 2)}`, `HP ${fmt(d.hp, 2)}`);
    else if (!this._base) parts.push("détail HC/HP en attente");
    if (d.cost !== null) parts.push(euro(d.cost));
    else if (d.costEst !== null) parts.push(`≈ ${euro(d.costEst)}`);
    const peak =
      d.mp !== null
        ? `Pic ${fmt(d.mp, 2)} kVA${d.mpTime ? ` à ${d.mpTime.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}` : ""}${d.mpOver ? ' <em class="warn">dépassement</em>' : ""}`
        : "";
    return `<section class="detail">
      <div class="detail-h">${t ? `<span class="tag ${t.cls}">${t.label}</span>` : ""}<span>${esc(cap(when))}</span></div>
      <div class="detail-v">${parts.join("<span class=\"sep\"></span>")}</div>
      ${peak ? `<div class="detail-p">${peak}</div>` : ""}
    </section>`;
  }

  /* ------------------------------------------------- puissance max */

  _power(days) {
    const withMp = days.filter((d) => d.mp !== null);
    if (!withMp.length) return "";
    const top = withMp.reduce((m, d) => (d.mp > m.mp ? d : m));
    const sub = MED.num(this._config.subscribed_power);
    const over = days.some((d) => d.mpOver);
    const pct = sub ? Math.min(100, (top.mp / sub) * 100) : null;
    const when = top.date ? top.date.toLocaleDateString("fr-FR", { day: "numeric", month: "long" }).replace(/^1 /, "1er ") : "";
    const hour = top.mpTime ? top.mpTime.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "";
    return `<section class="power ${over ? "is-over" : ""}">
      <div class="power-t"><span>Puissance maximale sur ${days.length} jours</span><b>${fmt(top.mp, 2)} kVA</b></div>
      ${pct !== null ? `<div class="gauge"><i style="width:${pct}%"></i></div>` : ""}
      <div class="power-n">Le ${esc(when)}${hour ? ` à ${hour}` : ""}${sub ? `, pour ${fmt(sub, 0)} kVA souscrits` : ""}${
        over ? ". Dépassement de la puissance souscrite sur la période." : ""
      }</div>
    </section>`;
  }

  /* ---------------------------------------------------------- EcoWatt */

  _ecowatt() {
    if (this._config.show_ecowatt === false) return "";
    const st = this._state(this._config.ecowatt);
    if (!st || ["unknown", "unavailable", ""].includes(String(st.state))) return "";
    const LEVELS = {
      1: { cls: "e-ok", label: "Pas d'alerte" },
      2: { cls: "e-warn", label: "Système électrique tendu" },
      3: { cls: "e-alert", label: "Système très tendu, coupures possibles" },
    };
    const lvl = LEVELS[Math.round(Number(st.state))];
    const msg = st.attributes?.message || (lvl ? lvl.label : st.state);
    return `<section class="eco ${lvl ? lvl.cls : ""}" title="${esc(this._config.ecowatt)} : ${esc(st.state)}">
      <span class="eco-l">EcoWatt</span><span class="dot"></span><span>${esc(msg)}</span></section>`;
  }

  /* ----------------------------------------------------------- pied */

  _footer(all, prices, hpPct) {
    const last = all.find((d) => d.total !== null && d.date);
    const bits = [];
    if (last) bits.push(`Données Enedis jusqu'au ${last.date.toLocaleDateString("fr-FR")}`);
    if (this._config.show_cost) {
      const abo = this._subscription ? `abonnement compris (${euro(this._subscription)}/mois)` : "hors abonnement";
      bits.push(this._manualPriced
        ? `coûts estimés ${abo}, au prix saisi dans la carte`
        : this._offerPriced
        ? `coûts estimés ${abo}, au prix de l'offre choisie dans MyElectricalData`
        : prices ? `coûts estimés ${abo}, au prix Tempo du jour` : "prix Tempo introuvables, coûts masqués");
    }
    if (all.some((d) => d.est) && hpPct !== null) bits.push(`barres claires : répartition HC/HP estimée (${fmt(hpPct, 1)} % HP)`);
    return `<footer>${bits.join(", ")}.</footer>`;
  }
}

/* ------------------------------------------------------------------ style */

/** Règles des couleurs par couleur Tempo : sans réglage, elles retombent sur les couleurs HC / HP générales. */
const TEXT_DEFAULT = { hc: ["#8fb0f0", "#2f5fb8"], hp: ["#eaa070", "#b35619"] };
const TEMPO_CSS = TEMPO_KEYS.flatMap((t) =>
  ["hc", "hp"].map((k) => `
.chart rect.${k}.tb-${t} { fill: var(--med-${k}-${t}, var(--med-${k})); }
.split.tb-${t} .bar .${k}, .legend .k-${k}.tb-${t} { background: var(--med-${k}-${t}, var(--med-${k})); }
.split.tb-${t} .k-${k} { color: var(--med-${k}-${t}-text, var(--med-${k}-text, ${TEXT_DEFAULT[k][0]})); }
ha-card.light .split.tb-${t} .k-${k} { color: var(--med-${k}-${t}-text, var(--med-${k}-text, ${TEXT_DEFAULT[k][1]})); }`),
).join("");

const STYLE_BASE = `<style>
:host {
  --med-bg: #1a2434; --med-surface: #212d40; --med-line: #2f3d55;
  --med-text: #e7edf5; --med-muted: #8fa0b8;
  --med-green: #96d21f; --med-blue: #1d93e3;
  --med-hc: #4a7bd8; --med-hp: #d27333;
  --t-blue: #3f7ff0; --t-white: #e9eef4; --t-red: #ee4a4a;
  --med-up: #f08a4b; --med-down: #5fcf8a;
}
ha-card { background: var(--med-bg); color: var(--med-text); border: 1px solid var(--med-line);
  border-radius: 18px; overflow: hidden; font-variant-numeric: tabular-nums; container-type: inline-size; }
header { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 18px 8px; flex-wrap: wrap; }
.brand { display: flex; align-items: center; gap: 10px; }
.brand svg { width: 34px; height: 34px; fill: none; }
.brand .house { stroke: var(--med-green); stroke-width: 2.4; stroke-linejoin: round; stroke-linecap: round; }
.brand .bolt { fill: var(--med-accent, var(--med-blue)); }
.title { font-size: 1.15rem; font-weight: 700; letter-spacing: .2px; }
.sub { font-size: .78rem; color: var(--med-muted); }
.tempo { display: flex; gap: 8px; }
.pill { display: flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 999px;
  background: var(--med-surface); border: 1px solid var(--med-line); font-size: .78rem; }
.pill-l { color: var(--med-muted); }
.pill-v { font-weight: 600; }
.dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; background: var(--med-muted); flex: none; }
.t-blue .dot { background: var(--t-blue); } .t-white .dot { background: var(--t-white); } .t-red .dot { background: var(--t-red); }
.t-none .pill-v { color: var(--med-muted); font-weight: 400; }
.quotas { display: flex; align-items: center; gap: 14px; padding: 0 18px 10px; font-size: .82rem; }
.quota { display: inline-flex; align-items: center; gap: 5px; font-weight: 600; }
.quota small { color: var(--med-muted); font-weight: 400; }
.quota-l { color: var(--med-muted); }

.hero { margin: 4px 12px 0; padding: 16px; border-radius: 14px; background: var(--med-surface);
  border: 1px solid var(--med-line); display: grid; grid-template-columns: 1fr auto; gap: 6px 16px; }
.hero-l { color: var(--med-muted); font-size: .85rem; }
.hero-v { font-size: 2.4rem; font-weight: 700; line-height: 1.1; }
.hero-v span, .tile-v span { font-size: .9rem; font-weight: 500; color: var(--med-muted); margin-left: 4px; }
.hero-r { text-align: right; align-self: center; }
.cost { font-size: 1.6rem; font-weight: 700; color: var(--med-green); }
.cost.none { color: var(--med-muted); }
.cost.est { color: var(--med-text); opacity: .85; }
.hero-p { font-size: .75rem; color: var(--med-muted); margin-top: 6px; }
.cost-l { font-size: .75rem; color: var(--med-muted); max-width: 160px; }
.evo { font-size: .8rem; font-weight: 600; margin-top: 2px; }
.evo.up { color: var(--med-up); } .evo.down { color: var(--med-down); }
.split { grid-column: 1 / -1; margin-top: 6px; }
.split.wait { font-size: .8rem; color: var(--med-muted); border-top: 1px dashed var(--med-line); padding-top: 8px; }
.bar { display: flex; height: 8px; border-radius: 6px; overflow: hidden; background: var(--med-line); }
.bar i { display: block; } .bar .hc { background: var(--med-hc); } .bar .hp { background: var(--med-hp); }
.split-l { display: flex; justify-content: space-between; font-size: .78rem; margin-top: 6px; }
.k-hc { color: var(--med-hc-text, #8fb0f0); } .k-hp { color: var(--med-hp-text, #eaa070); }

.tiles { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin: 10px 12px 0; }
@container (min-width: 620px) { .tiles { grid-template-columns: repeat(4, 1fr); } }
@container (min-width: 620px) { .tiles.six { grid-template-columns: repeat(3, 1fr); } }
.tile { padding: 12px; border-radius: 12px; border: 1px solid var(--med-line); }
.tile-l { font-size: .78rem; color: var(--med-muted); }
.tile-v { font-size: 1.35rem; font-weight: 700; margin-top: 2px; }
.tile-n { font-size: .72rem; color: var(--med-muted); margin-top: 4px; }

.chart { margin: 14px 12px 0; }
.chart-h { display: flex; justify-content: space-between; font-size: .82rem; color: var(--med-muted); margin: 0 4px 6px; }
.legend { display: flex; align-items: center; gap: 6px; }
.legend i { width: 10px; height: 10px; border-radius: 3px; display: inline-block; margin-left: 6px; }
.legend .k-hc { background: var(--med-hc); } .legend .k-hp { background: var(--med-hp); }
.chart-h { flex-wrap: wrap; row-gap: 4px; }
/* durée de l'historique choisie sur la carte (7, 14 ou 31 jours) */
.zl-range-w { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
.zl-range { display: inline-flex; border: 1px solid var(--med-line); border-radius: 999px; overflow: hidden; }
.zl-range button { all: unset; cursor: pointer; padding: 2px 9px; font-size: calc(.74rem * var(--fs, 1)); color: var(--med-muted); line-height: 1.5; }
.zl-range button + button { border-left: 1px solid var(--med-line); }
.zl-range button.on { background: var(--med-blue); color: #fff; font-weight: 600; }
.zl-range button:hover:not(.on) { color: var(--med-text); }
.zl-range button:focus-visible { outline: 2px solid var(--med-blue); outline-offset: -2px; }
.zl-range-n { font-style: normal; font-size: calc(.7rem * var(--fs, 1)); }
.chart-h > span:first-child, .legend .legend-t { white-space: nowrap; }
.legend .legend-t { margin-right: 2px; }
.legend i.pair { margin-left: 2px; }
${TEMPO_CSS}
.chart svg { width: 100%; height: 130px; display: block; }
.chart rect.hc { fill: var(--med-hc); } .chart rect.hp { fill: var(--med-hp); }
.chart rect.partial { fill: var(--med-muted); opacity: .35; }
.chart rect.base { fill: var(--med-base, var(--med-hc)); }
.legend .k-base { background: var(--med-base, var(--med-hc)); }
.chart g.est { opacity: .45; }
.chart rect.sel { fill: rgba(255,255,255,.06); }
.chart rect.hit { fill: transparent; cursor: pointer; }
.days { display: grid; margin-top: 4px; }
/* échelle des graphiques : colonne des valeurs à gauche, lignes horizontales discrètes */
.plot { position: relative; }
.chart.scaled { --axis: 32px; }
.chart.scaled .plot, .chart.scaled .days, .chart.scaled .zl-hl { margin-left: var(--axis); }
.axis { position: absolute; top: 0; bottom: 0; left: calc(-1 * var(--axis)); width: calc(var(--axis) - 5px); pointer-events: none; }
.axis span { position: absolute; right: 0; transform: translateY(-50%); font-size: calc(.62rem * var(--fs, 1)); line-height: 1;
  color: var(--med-muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
.axis span:first-child { transform: translateY(-100%); }
.chart line.grid { stroke: var(--med-line); stroke-width: 1; stroke-dasharray: 3 3; }
/* barres découpées par index (Tempo) : six couleurs distinctes par défaut, HC claire et HP foncée ;
   les couleurs réglées (hc_blue_color … hp_red_color) passent avant */
.chart.by-index { --ix-hc-blue: #7fb6f2; --ix-hp-blue: #2563c9; --ix-hc-white: #d5dbe3; --ix-hp-white: #8d97a6;
  --ix-hc-red: #f2958c; --ix-hp-red: #c0392b; }
ha-card.light .chart.by-index { --ix-hc-white: #c3cad4; --ix-hp-white: #7b8594; }
${["blue", "white", "red"].flatMap((t) => ["hc", "hp"].map((k) => `.chart.by-index rect.${k}.tb-${t}, .chart.by-index .legend .k-${k}.tb-${t}, .chart.by-index .sw.k-${k}.tb-${t} { fill: var(--med-${k}-${t}, var(--ix-${k}-${t})); background: var(--med-${k}-${t}, var(--ix-${k}-${t})); }`)).join("\n")}
/* total au-dessus des barres, seulement si elles sont assez larges (classe posée après mesure) */
.plot .tot { position: absolute; transform: translate(-50%, -100%); margin-top: -2px; display: none; pointer-events: none;
  font-size: calc(.6rem * var(--fs, 1)); line-height: 1; color: var(--med-muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
.plot.tot-on .tot { display: block; }
.plot.tot-on { margin-top: 10px; }
/* courbe de puissance (show_power_curve) : échelle en kVA à droite, point en direct au bout de la courbe */
.zl-hours.with-pw svg { height: 110px; overflow: visible; }
.chart .tcurve { fill: none; stroke: var(--med-text); stroke-width: 2; stroke-dasharray: 5 3; stroke-linecap: round; stroke-linejoin: round; opacity: .75; pointer-events: none; }
.legend i.k-tmp { width: 14px; height: 0; border-radius: 0; border-top: 2px dashed var(--med-text); background: none; opacity: .75; vertical-align: middle; }
.legend .tmp-l { margin-left: 8px; color: var(--med-muted); }
.chart .pcurve { fill: none; stroke: var(--zl-curve, #d946ef); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; pointer-events: none;
  filter: drop-shadow(0 0 3px var(--zl-curve, #d946ef)); }
.plot .pdot { position: absolute; width: 9px; height: 9px; border-radius: 50%; background: var(--zl-curve, #d946ef); pointer-events: none;
  transform: translate(-50%, -50%); box-shadow: 0 0 8px 2px var(--zl-curve, #d946ef); animation: zl-beat 1.2s ease-in-out infinite; }
@keyframes zl-beat { 0%, 100% { transform: translate(-50%, -50%) scale(1); } 12% { transform: translate(-50%, -50%) scale(1.45); }
  24% { transform: translate(-50%, -50%) scale(1); } 36% { transform: translate(-50%, -50%) scale(1.25); } 50% { transform: translate(-50%, -50%) scale(1); } }
.zl-pl b { color: var(--zl-curve, #d946ef); font-weight: 600; font-variant-numeric: tabular-nums; }
.zl-pl { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
.zl-pl i, .plot .tip .sw.k-pw { width: 12px; height: 3px; border-radius: 2px; background: var(--zl-curve, #d946ef); }
/* bulle des graphiques */
.chart rect.hit-h { fill: transparent; }
.plot .tip { position: absolute; z-index: 3; min-width: 150px; max-width: 240px; padding: 8px 10px; border-radius: 10px;
  background: var(--med-bg); border: 1px solid var(--med-line); box-shadow: 0 8px 22px rgba(0, 0, 0, .35);
  display: grid; gap: 3px; font-size: calc(.74rem * var(--fs, 1)); pointer-events: none; color: var(--med-text); }
.plot .tip[hidden] { display: none; }
.plot .tip b { font-size: calc(.78rem * var(--fs, 1)); margin-bottom: 2px; }
.plot .tip span { display: flex; align-items: center; gap: 6px; white-space: nowrap; }
.plot .tip em { margin-left: auto; padding-left: 10px; font-style: normal; font-weight: 600; font-variant-numeric: tabular-nums; }
.plot .tip .tip-t { border-top: 1px solid var(--med-line); padding-top: 4px; margin-top: 2px; font-weight: 600; }
.plot .tip .sw { width: 10px; height: 10px; border-radius: 3px; flex: none; background: var(--med-muted); }
.plot .tip .sw.k-tmp { height: 0; border-radius: 0; border-top: 2px dashed var(--med-text); background: none; }
.plot .tip .sw.k-hc { background: var(--med-hc); } .plot .tip .sw.k-hp { background: var(--med-hp); }
${["blue", "white", "red"].flatMap((t) => ["hc", "hp"].map((k) => `.chart:not(.by-index) .tip .sw.k-${k}.tb-${t} { background: var(--med-${k}-${t}, var(--med-${k})); }`)).join("\n")}
.day { all: unset; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 1px;
  padding: 4px 0; border-radius: 8px; font-size: .68rem; color: var(--med-muted); text-transform: capitalize; }
.day b { color: var(--med-text); font-size: .78rem; }
.day .dot { width: 6px; height: 6px; margin-top: 2px; }
.day.on { background: var(--med-surface); }
.day:focus-visible { outline: 2px solid var(--med-accent, var(--med-blue)); }

.detail { margin: 8px 12px 0; padding: 10px 12px; border-radius: 12px; background: var(--med-surface); border: 1px solid var(--med-line); }
.detail-h { display: flex; align-items: center; gap: 8px; font-size: .8rem; color: var(--med-muted); }
.tag { padding: 1px 8px; border-radius: 999px; font-size: .72rem; font-weight: 700; color: #0f1724; }
.tag.t-blue { background: var(--t-blue); color: #fff; } .tag.t-white { background: var(--t-white); } .tag.t-red { background: var(--t-red); color: #fff; }
.detail-v { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; margin-top: 4px; font-size: .9rem; }
.sep { width: 1px; height: 12px; background: var(--med-line); }
.detail-p { font-size: .78rem; color: var(--med-muted); margin-top: 4px; }
.warn { color: var(--t-red); font-style: normal; font-weight: 600; }

.power { margin: 10px 12px 0; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--med-line); }
.power.is-over { border-color: var(--t-red); }
.power-t { display: flex; justify-content: space-between; font-size: .85rem; }
.gauge { height: 6px; border-radius: 6px; background: var(--med-line); margin: 8px 0 6px; overflow: hidden; }
.gauge i { display: block; height: 100%; background: linear-gradient(90deg, var(--med-green), var(--med-accent, var(--med-blue))); }
.is-over .gauge i { background: var(--t-red); }
.power-n { font-size: .75rem; color: var(--med-muted); }

.eco { margin: 10px 12px 0; padding: 8px 12px; border-radius: 12px; border: 1px solid var(--med-line); font-size: .82rem; display: flex; align-items: center; gap: 8px; }
.eco.e-ok .dot { background: var(--med-down); }
.eco.e-warn { border-color: #f0a33a; } .eco.e-warn .dot { background: #f0a33a; }
.eco.e-alert { border-color: var(--t-red); } .eco.e-alert .dot { background: var(--t-red); }
.eco-l { color: var(--med-muted); }
footer { padding: 10px 18px 14px; font-size: .7rem; color: var(--med-muted); }
.empty { padding: 18px; display: flex; flex-direction: column; gap: 6px; font-size: .9rem; }
.empty span { color: var(--med-muted); }
/* Thème Home Assistant : fond, textes et bordures suivent le thème clair ou sombre */
ha-card.th-ha {
  /* accent (icônes, onglets, sélections, contours) : couleur principale du thème ; les bleus porteurs de sens restent bleus */
  --med-accent: var(--primary-color, #1d93e3);
  --med-on-accent: var(--text-primary-color, #fff);
  --med-bg: var(--ha-card-background, var(--card-background-color, #fff));
  --med-surface: color-mix(in srgb, var(--primary-text-color, #000) 5%, transparent);
  --med-line: var(--divider-color, rgba(127, 127, 127, .25));
  --med-text: var(--primary-text-color, #1f2937);
  --med-muted: var(--secondary-text-color, #6b7280);
  border-radius: var(--ha-card-border-radius, 12px);
  border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
}
ha-card.th-ha.light { --med-green: #4c8a0b; --med-up: #c2560f; --med-down: #1d8a4b; }
/* Style MyElectricalData en version claire (theme: auto quand Home Assistant est en mode clair) */
ha-card.th-v2.light {
  --med-bg: #ffffff; --med-surface: #f2f5f9; --med-line: #dbe2ec;
  --med-text: #1a2434; --med-muted: #5b6b82;
  --med-green: #4c8a0b; --med-blue: #1673b8; --med-up: #c2560f; --med-down: #1d8a4b;
  box-shadow: 0 1px 3px rgba(26, 36, 52, .08);
}
ha-card.light .k-hc { color: var(--med-hc-text, #2f5fb8); }
ha-card.light .k-hp { color: var(--med-hp-text, #b35619); }
ha-card.light .t-white .dot, ha-card.light .tag.t-white { box-shadow: inset 0 0 0 1px #aab3c0; }
ha-card.light .chart rect.sel { fill: rgba(0, 0, 0, .05); }
ha-card.light .tag.t-white { color: #1f2937; }
@media (max-width: 420px) { .hero-v { font-size: 2rem; } .tempo { width: 100%; } }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
.tiles.h3 { grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(2, auto); grid-auto-flow: column; }
.tiles.h3 .tile { padding: 8px 10px; min-width: 0; }
@container (max-width: 420px) { .tiles.h3 .tile-v { font-size: 1.1rem; } .tiles.h3 .tile-n { font-size: .66rem; } }
</style>`;
// Variable --fs (réglage « taille de la police ») : sans réglage elle vaut 1 et rien ne change.
const STYLE = STYLE_BASE.replace(/(-?\d*\.?\d+)rem/g, "calc($1rem * var(--fs, 1))");

/* ----------------------------------------------------------------- éditeur */

const SCHEMA = [
  { name: "entity", required: true, selector: { entity: { domain: "sensor" } } },
  { name: "title", selector: { text: {} } },
  {
    name: "days",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "7", label: "7 jours" },
          { value: "14", label: "14 jours" },
          { value: "31", label: "31 jours" },
        ],
      },
    },
  },
  { name: "subscribed_power", selector: { number: { min: 3, max: 36, step: 3, mode: "box", unit_of_measurement: "kVA" } } },
  // Prix de son contrat, quand ils ne sont pas dans MyElectricalData (facultatifs)
  { name: "subscription_price", selector: { number: { min: 0, max: 200, step: 0.01, mode: "box", unit_of_measurement: "€/mois" } } },
  { name: "hc_price", selector: { number: { min: 0, max: 2, step: 0.0001, mode: "box", unit_of_measurement: "€/kWh" } } },
  { name: "hp_price", selector: { number: { min: 0, max: 2, step: 0.0001, mode: "box", unit_of_measurement: "€/kWh" } } },
  { name: "base_price", selector: { number: { min: 0, max: 2, step: 0.0001, mode: "box", unit_of_measurement: "€/kWh" } } },
  {
    name: "theme",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "v2", label: "Style MyElectricalData (bleu nuit)" },
          { value: "auto", label: "Style MyElectricalData, clair ou sombre selon Home Assistant" },
          { value: "ha", label: "Thème Home Assistant (clair ou sombre)" },
        ],
      },
    },
  },
  { name: "show_cost", selector: { boolean: {} } },
  { name: "show_pdl", selector: { boolean: {} } },
  { name: "show_tempo", selector: { boolean: {} } },
  { name: "show_ecowatt", selector: { boolean: {} } },
  { name: "show_week", selector: { boolean: {} } },
  { name: "tiles_horizontal", selector: { boolean: {} } },
  { name: "show_power", selector: { boolean: {} } },
  { name: "font_size", selector: { number: { min: 70, max: 150, step: 5, mode: "slider", unit_of_measurement: "%" } } },
  { name: "tempo_today", selector: { entity: { domain: "sensor" } } },
  { name: "tempo_tomorrow", selector: { entity: { domain: "sensor" } } },
  { name: "tempo_info", selector: { entity: { domain: "sensor" } } },
  { name: "ecowatt", selector: { entity: { domain: "sensor" } } },
  { name: "price_prefix", selector: { text: {} } },
];

const LABELS = {
  entity: "Consommation (sensor.linky_<pdl>_consumption)",
  title: "Titre",
  days: "Historique affiché",
  subscribed_power: "Puissance souscrite (kVA du compteur)",
  subscription_price: "Abonnement mensuel TTC (facultatif : ajouté au coût, au prorata des jours)",
  theme: "Couleurs de la carte",
  show_cost: "Afficher les coûts estimés",
  show_pdl: "Afficher le numéro de PDL",
  show_tempo: "Afficher Tempo (couleurs d'aujourd'hui et de demain, jours restants, pastilles du graphique, coût aux prix Tempo) : à couper sans contrat Tempo",
  show_ecowatt: "Afficher EcoWatt",
  show_week: "Afficher la semaine en cours et la semaine dernière",
  tiles_horizontal: "Cases en 3 colonnes (avec la semaine)",
  show_power: "Afficher la puissance maximale sur la période",
  font_size: "Taille de la police (100 % = taille d'origine)",
  tempo_today: "Tempo aujourd'hui",
  tempo_tomorrow: "Tempo demain",
  tempo_info: "Tempo, jours restants",
  ecowatt: "EcoWatt (masqué si indisponible)",
  price_prefix: "Préfixe des capteurs de prix Tempo",
  hc_price: "Prix du kWh en heures creuses, TTC (facultatif : remplace celui de l'offre)",
  hp_price: "Prix du kWh en heures pleines, TTC (facultatif : remplace celui de l'offre)",
  base_price: "Prix du kWh, option Base, TTC (facultatif)",
};

const DAYS_SELECT = SCHEMA.find((s) => s.name === "days");
const THEME_SELECT = SCHEMA.find((s) => s.name === "theme");

const WHEEL_STYLE = `<style>
.med-colors { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-top: 16px; }
.med-colors[hidden] { display: none; }
.med-color { border: 1px solid var(--divider-color, #e0e0e0); border-radius: 12px; padding: 12px; min-width: 0; }
.med-color-t { font-weight: 500; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }
.med-color-t i { width: 18px; height: 18px; border-radius: 50%; border: 1px solid var(--divider-color, #ccc); flex: none; }
.med-wheel { position: relative; width: 180px; max-width: 100%; aspect-ratio: 1; margin: 0 auto; border-radius: 50%;
  touch-action: none; cursor: crosshair;
  background: radial-gradient(circle closest-side, #fff, rgba(255, 255, 255, 0)),
    conic-gradient(from 90deg, red, yellow, lime, cyan, blue, magenta, red); }
.med-wheel .shade { position: absolute; inset: 0; border-radius: 50%; background: #000; pointer-events: none; }
.med-wheel .dot { position: absolute; width: 18px; height: 18px; margin: -11px 0 0 -11px; border-radius: 50%;
  border: 2px solid #fff; box-shadow: 0 0 0 1px rgba(0, 0, 0, .5), 0 1px 4px rgba(0, 0, 0, .4); pointer-events: none; }
.med-color label { display: flex; align-items: center; gap: 8px; margin-top: 10px; font-size: .9rem; }
.med-color input[type=range] { flex: 1; min-width: 0; width: 100%; accent-color: var(--primary-color, #03a9f4); }
.med-color-r { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
.med-color-r input[type=text] { flex: 1; min-width: 0; font: inherit; padding: 6px 8px; border-radius: 6px;
  border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); color: var(--primary-text-color, #000); }
.med-color-r button { font: inherit; font-size: .85rem; padding: 6px 10px; border-radius: 6px; cursor: pointer;
  border: 1px solid var(--divider-color, #ccc); background: transparent; color: var(--primary-color, #03a9f4); }
.med-color small { display: block; margin-top: 6px; color: var(--secondary-text-color, #666); }
.med-tempo-t { display: flex; align-items: center; gap: 8px; margin-top: 16px; font-weight: 500; cursor: pointer; }
.med-small { grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; margin-top: 10px; }
.med-small .med-color { padding: 10px; }
.med-small .med-wheel { width: 120px; }
/* Colonnes étroites : luminosité sous son libellé, code et bouton l'un sous l'autre */
.med-small .med-color label { flex-direction: column; align-items: stretch; gap: 4px; font-size: .8rem; }
.med-small .med-color-r { flex-wrap: wrap; }
.med-small .med-color-r input[type=text], .med-small .med-color-r button { flex: 1 1 100%; }
.med-small .med-color-r button { padding: 6px 8px; }
</style>`;

function makeEditor(schema, labels, defaults, colors = []) {
  const schemaFor = typeof schema === "function" ? schema : () => schema;
  const hasDays = schemaFor(defaults).some(function has(s) { return s.name === "days" || (s.schema || []).some(has); });
  return class extends HTMLElement {
    setConfig(config) {
      this._config = { ...config };
      this._draw();
    }

    set hass(hass) {
      this._hass = hass;
      if (this._form) this._form.hass = hass;
      else this._draw();
    }

    _draw() {
      if (!this._hass || !this._config) return;
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.computeLabel = (s) => labels[s.name] || s.name;
        this._form.addEventListener("value-changed", (ev) => {
          const v = { ...ev.detail.value };
          if (hasDays && v.days !== undefined) v.days = Number(v.days);
          // Les couleurs se règlent avec les roues, hors du formulaire : garder la valeur en cours
          for (const c of colors) {
            if (this._config[c.key] !== undefined) v[c.key] = this._config[c.key];
            else delete v[c.key];
          }
          this._config = v;
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: v }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      this._form.hass = this._hass;
      this._form.schema = schemaFor({ ...defaults, ...this._config });
      this._form.data = hasDays
        ? { ...defaults, ...this._config, days: String(this._config.days || defaults.days) }
        : { ...defaults, ...this._config };
      if (colors.length) this._drawColors();
    }

    _emit() {
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
    }

    /** Enregistre une couleur (null : retour à la couleur par défaut, l'option disparaît du YAML). */
    _setColor(key, hex) {
      const v = { ...this._config };
      if (hex) v[key] = hex;
      else delete v[key];
      this._config = v;
      // Les roues Tempo non réglées suivent les couleurs HC / HP générales : tout repeindre
      for (const c of colors) this._paintColor(c.key);
      this._emit();
    }

    /** Couleur affichée quand l'option n'est pas réglée : la sienne par défaut, ou celle de l'option de repli. */
    _fallbackHex(c) {
      if (!c.fallback) return c.def;
      const base = colors.find((x) => x.key === c.fallback);
      return toHex(this._config[c.fallback]) || base.def;
    }

    _drawColors() {
      if (!this._colors) {
        const block = (c) => {
          const small = c.group === "tempo";
          const def = c.hint || (c.fallback ? `couleur ${c.key.slice(0, 2).toUpperCase()} ci-dessus` : c.def);
          return `
          <div class="med-color" data-key="${c.key}">
            <div class="med-color-t"><i></i>${esc(c.label)}</div>
            <div class="med-wheel"><div class="shade"></div><div class="dot"></div></div>
            <label>Luminosité <input type="range" min="10" max="100" step="1"></label>
            <div class="med-color-r"><input type="text" spellcheck="false" aria-label="Code couleur">
              <button type="button">${small ? "Par défaut" : "Couleur par défaut"}</button></div>
            <small>Par défaut : ${def}</small>
          </div>`;
        };
        const main = colors.filter((c) => !c.group);
        const tempo = colors.filter((c) => c.group === "tempo");
        this._colors = document.createElement("div");
        this._colors.innerHTML = WHEEL_STYLE + `<div class="med-colors">${main.map(block).join("")}</div>${
          tempo.length
            ? `<label class="med-tempo-t"><input type="checkbox"> Couleurs selon la couleur Tempo du jour (6 roues)</label>
               <div class="med-colors med-small" hidden>${tempo.map(block).join("")}</div>`
            : ""}`;
        this.appendChild(this._colors);
        for (const c of colors) this._bindColor(c);
        const toggle = this._colors.querySelector(".med-tempo-t input");
        if (toggle) {
          const grid = this._colors.querySelector(".med-small");
          toggle.checked = tempo.some((c) => this._config[c.key] !== undefined);
          grid.hidden = !toggle.checked;
          toggle.addEventListener("change", () => {
            grid.hidden = !toggle.checked;
            // Décocher retire les six couleurs Tempo : la carte reprend les couleurs HC / HP générales
            if (!toggle.checked && tempo.some((c) => this._config[c.key] !== undefined)) {
              const v = { ...this._config };
              for (const c of tempo) delete v[c.key];
              this._config = v;
              for (const c of colors) this._paintColor(c.key);
              this._emit();
            }
          });
        }
      }
      for (const c of colors) this._paintColor(c.key);
    }

    _bindColor(c) {
      const box = this._colors.querySelector(`[data-key="${c.key}"]`);
      const wheel = box.querySelector(".med-wheel");
      const range = box.querySelector("input[type=range]");
      const text = box.querySelector("input[type=text]");
      const current = () => hexToHsv(toHex(this._config[c.key]) || this._fallbackHex(c));
      const pick = (ev) => {
        const r = wheel.getBoundingClientRect();
        const dx = ev.clientX - (r.left + r.width / 2), dy = ev.clientY - (r.top + r.height / 2);
        const h = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
        const sat = Math.min(1, Math.hypot(dx, dy) / (r.width / 2));
        this._setColor(c.key, hsvToHex(h, sat, current().v || 1));
      };
      wheel.addEventListener("pointerdown", (ev) => {
        wheel.setPointerCapture(ev.pointerId);
        this._dragging = c.key;
        pick(ev);
      });
      wheel.addEventListener("pointermove", (ev) => { if (this._dragging === c.key) pick(ev); });
      const stop = () => { this._dragging = null; };
      wheel.addEventListener("pointerup", stop);
      wheel.addEventListener("pointercancel", stop);
      range.addEventListener("input", () => {
        const { h, s } = current();
        this._setColor(c.key, hsvToHex(h, s, Number(range.value) / 100));
      });
      text.addEventListener("change", () => {
        const v = text.value.trim();
        if (!v) return this._setColor(c.key, null);
        const hex = toHex(v.startsWith("#") ? v : `#${v}`) || toHex(v);
        if (hex) this._setColor(c.key, hex);
        else this._paintColor(c.key);
      });
      box.querySelector("button").addEventListener("click", () => this._setColor(c.key, null));
    }

    _paintColor(key) {
      const c = colors.find((x) => x.key === key);
      const box = this._colors?.querySelector(`[data-key="${key}"]`);
      if (!c || !box) return;
      const chosen = toHex(this._config[key]);
      const hex = chosen || this._fallbackHex(c);
      const { h, s, v } = hexToHsv(hex);
      const dot = box.querySelector(".dot");
      const rad = (h * Math.PI) / 180;
      dot.style.left = `${50 + 50 * s * Math.cos(rad)}%`;
      dot.style.top = `${50 + 50 * s * Math.sin(rad)}%`;
      dot.style.background = hex;
      box.querySelector(".shade").style.opacity = String(1 - v);
      box.querySelector(".med-color-t i").style.background = hex;
      const range = box.querySelector("input[type=range]");
      if (document.activeElement !== range && this._dragging !== key) range.value = String(Math.round(v * 100));
      const text = box.querySelector("input[type=text]");
      const raw = this._config[key];
      if (document.activeElement !== text) text.value = raw === undefined ? "" : typeof raw === "string" ? raw : chosen || "";
      text.placeholder = this._fallbackHex(c);
    }
  };
}


/* ===================================================================== ZLinky */

/** Lecture des statistiques de Home Assistant (index HC, HP ou Base du LiXee, puissance apparente). */
const ZL = {
  DAY: 86400000,
  dayOf: (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()),
  key: (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
  /** Début d'une ligne de statistiques : nombre (ms) ou date ISO selon la version de Home Assistant. */
  start: (row) => new Date(typeof row.start === "number" ? row.start : Date.parse(row.start)),
  /** Consommation maximale possible en une heure : 36 kVA, la plus forte puissance souscrite d'un particulier, avec une marge. */
  MAX_KWH_H: 40,
  /** Corrige les sauts des statistiques. Une trame mal lue du ZLinky (index à 0,8 kWh au lieu de 1 924,7 pendant une
   *  minute) passe pour une remise à zéro : Home Assistant compte alors tout l'index au retour (+1 924 kWh en une heure).
   *  Une consommation impossible (négative, ou plus de MAX_KWH_H par heure) est remplacée par l'écart entre l'index
   *  en fin de période et celui de la période précédente, s'il est plausible ; sinon elle est ignorée. */
  clean(rows, hours) {
    const cap = ZL.MAX_KWH_H * hours;
    let prev = null;
    return (rows || []).map((row) => {
      let change = row.change;
      if (Number.isFinite(change) && (change < 0 || change > cap)) {
        const diff = prev && Number.isFinite(prev.state) && Number.isFinite(row.state) ? row.state - prev.state : NaN;
        change = diff >= 0 && diff <= cap ? diff : null;
      }
      prev = row;
      return change === row.change ? row : { ...row, change };
    });
  },
  /** Valeur d'un index en kWh d'après son unité (Wh, kWh, MWh). */
  kwh(state) {
    const v = Number(state?.state);
    if (!Number.isFinite(v)) return null;
    const u = String(state.attributes?.unit_of_measurement || "kWh");
    return u === "Wh" ? v / 1000 : u === "MWh" ? v * 1000 : v;
  },
  /** Puissance en kVA d'après son unité (VA, kVA, W, kW). */
  kva(value, unit) {
    const v = Number(value);
    if (!Number.isFinite(v)) return null;
    return /^k/i.test(String(unit || "")) ? v : v / 1000;
  },
  /** Prix d'une statistique dans le tableau Énergie : nombre fixe ou entité de prix (on cherche partout,
   *  la structure des préférences a changé selon les versions de Home Assistant). */
  energySource(prefs, statId) {
    let found = null;
    const walk = (o) => {
      if (found !== null || !o || typeof o !== "object") return;
      if (Array.isArray(o)) return o.forEach(walk);
      if (o.stat_energy_from === statId || o.stat_energy === statId) {
        found = { number: positivePrice(o.number_energy_price), entity: o.entity_energy_price || null, statCost: o.stat_cost || null };
        return;
      }
      Object.values(o).forEach(walk);
    };
    walk(prefs);
    return found;
  },
};

/** Index du ZLinky : clé de configuration, part (hc, hp, base) et couleur Tempo. */
const ZL_TEMPO_PARTS = ["blue", "white", "red"].flatMap((color) =>
  ["hc", "hp"].map((kind) => ({ key: `${kind}_${color}`, conf: `${kind}_${color}_entity`, kind, color })));

/** Couleur Tempo écrite par le ZLinky (BLEU, BLAN, ROUG…), par RTE (blue…) ou en français. */
const zlColor = (v) => {
  const s = String(v ?? "").toLowerCase();
  if (/^(blue|bleu|bbr.*jb|hcjb|hpjb)/.test(s) || s.includes("bleu")) return "blue";
  if (/^(white|blan|bbr.*jw|hcjw|hpjw)/.test(s) || s.includes("blanc")) return "white";
  if (/^(red|roug|bbr.*jr|hcjr|hpjr)/.test(s) || s.includes("rouge")) return "red";
  return null;
};

/** Le jour Tempo change à 6 h : entre minuit et 6 h, les sources qui suivent le compteur (Linky TIC, période HC / HP du
 *  ZLinky, intégration RTE Tempo) donnent encore la couleur de la veille. « Jusqu'à 6 h » et « Ensuite » remplacent alors
 *  « Aujourd'hui » et « Demain ». Les sources rangées par date (MyElectricalData) gardent leur libellé. */
const TEMPO_NIGHT_LABELS = { "Aujourd'hui": "Jusqu'à 6 h", "Demain": "Ensuite" };
const tempoNight = () => new Date().getHours() < 6;
const tempoLabel = (label, id, st) => (tempoNight() && st && (/linky_tic|couleur_actuelle|prochaine_couleur/.test(id || "")
  || String(st.attributes?.origine || "").startsWith("Linky TIC") || /^\s*(HC|HP)/i.test(String(st.state))) ? TEMPO_NIGHT_LABELS[label] || label : label);

/** Index proposés par l'éditeur et dans le message d'erreur : capteurs d'énergie en Wh ou kWh. */
const zlEnergyIds = (hass) =>
  Object.entries(hass?.states || {})
    .filter(([id, st]) => id.startsWith("sensor.") && /^(k|M)?Wh$/.test(String(st.attributes?.unit_of_measurement || "")))
    .map(([id]) => id);

/** Température extérieure du jour (statistiques de Home Assistant : moyenne, minimum, maximum) en courbe
 *  par-dessus l'historique, sur sa propre échelle (bande haute du graphique). Jours sans statistiques : trou. */
const tempCurve = (rows, chrono, slot, H) => {
  const keyOf = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  const byDay = new Map((rows || []).map((r) => {
    let t = typeof r.start === "number" ? r.start : Date.parse(r.start);
    if (t < 1e12) t *= 1000;
    return [keyOf(new Date(t)), r];
  }));
  const num = (v) => (v === null || v === undefined || v === "" ? null : Number.isFinite(Number(v)) ? Number(v) : null);
  const at = chrono.map((d) => {
    const r = d.date ? byDay.get(keyOf(d.date)) : null;
    const m = num(r?.mean);
    return m === null ? null : { mean: m, min: num(r.min), max: num(r.max) };
  });
  const ok = at.filter(Boolean);
  if (!ok.length) return { empty: true, at, path: "", legend: '<span class="tmp-l">Température : pas de statistiques</span>' };
  let lo = Math.min(...ok.map((p) => p.mean)), hi = Math.max(...ok.map((p) => p.mean));
  if (hi - lo < 4) { const c = (hi + lo) / 2; lo = c - 2; hi = c + 2; }
  const y = (v) => H * 0.08 + (1 - (v - lo) / (hi - lo)) * H * 0.55;
  let d = "", pen = false;
  at.forEach((p, k) => {
    if (!p) { pen = false; return; }
    d += `${pen ? "L" : "M"}${((k + 0.5) * slot).toFixed(2)} ${y(p.mean).toFixed(2)}`;
    pen = true;
  });
  const f = (v) => Number(v).toLocaleString("fr-FR", { maximumFractionDigits: 0 });
  const mn = Math.min(...ok.map((p) => p.mean)), mx = Math.max(...ok.map((p) => p.mean));
  return {
    at,
    path: `<path class="tcurve" vector-effect="non-scaling-stroke" d="${d}"/>`,
    legend: `<i class="k-tmp"></i>Temp. moy. ${f(mn)} à ${f(mx)} °C`,
  };
};
/** Texte d'une température du jour : moyenne, minimum et maximum. */
const tempText = (t) => (t ? `${t.mean.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} °C${t.min !== null && t.max !== null
  ? ` (${t.min.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} à ${t.max.toLocaleString("fr-FR", { maximumFractionDigits: 1 })})` : ""}` : "");

const ZL_DEFAULTS = {
  title: "ZLinky",
  days: 14,
  hc_entity: "",
  hp_entity: "",
  base_entity: "",
  ...Object.fromEntries(ZL_TEMPO_PARTS.map((p) => [p.conf, ""])),
  power_entity: "",
  tariff_entity: "",
  current_entity: "",
  voltage_entity: "",
  max_power_entity: "",
  lqi_entity: "",
  // informations affichées, chacune avec son interrupteur
  subtitle: "",
  show_subtitle: true,
  show_status: true,
  live_minutes: 10,
  show_power_now: true,
  show_current: true,
  show_voltage: true,
  show_max_power: true,
  show_tariff: true,
  show_price: true,
  show_index_total: true,
  show_index_hc: true,
  show_lqi: true,
  three_phase: true,
  show_phases: true,
  // une seule section « Compteur » (en direct + index), ou les deux sections séparées
  meter_grouped: true,
  meter_open: true,
  ccasn_entity: "",
  ccasn_prev_entity: "",
  show_ccasn: true,
  show_ccasn_prev: true,
  message_entity: "",
  message2_entity: "",
  show_messages: true,
  show_details: true,
  show_hc_ratio: true,
  show_period_picker: true,
  meter_summary_color: true,
  show_scale: true,
  chart_split: true,
  chart_totals: true,
  temperature_entity: "",
  show_power_curve: false,
  // sections rabattables : affichées ou masquées, puis ouvertes au départ (l'état choisi est retenu par le navigateur)
  show_live: true,
  show_index: true,
  show_totals: true,
  show_chart: true,
  live_open: true,
  index_open: true,
  totals_open: true,
  chart_open: true,
  message_test: false,
  show_meter: true,
  subscribed_power: null,
  show_cost: true,
  energy_prices: true,
  theme: "v2",
  show_pdl: false,
  show_tempo: false,
  // Capteurs RTE facultatifs : vides par défaut (l'éditeur ne signale pas d'entité inconnue) ; les noms connus
  // sont repris s'ils existent (withAliases)
  tempo_today: "",
  tempo_tomorrow: "",
  tempo_info: "",
  price_prefix: "sensor.edf_tempo_price_",
  ecowatt: "",
  show_ecowatt: true,
  show_week: false,
  show_power: true,
  tiles_horizontal: false,
  font_size: 100,
};

/** Bloc « compteur en direct » : pastilles comme celles de l'ancien tableau de bord. */
const ZL_STYLE = `<style>
ha-card { position: relative; display: block; }
.zl-msg { position: absolute; inset: 0; z-index: 5; display: flex; align-items: flex-start; justify-content: center; padding: 56px 14px 14px;
  background: color-mix(in srgb, var(--med-bg) 55%, transparent); backdrop-filter: blur(2px); border-radius: inherit; }
.zl-msg-box { display: flex; gap: 10px; align-items: flex-start; width: 100%; max-width: 440px; padding: 14px; border-radius: 14px;
  background: var(--med-bg); border: 2px solid #f0a33a; box-shadow: 0 10px 30px rgba(0, 0, 0, .45); color: var(--med-text); }
.zl-msg-box svg { width: 28px; height: 28px; flex: none; fill: #f0a33a; }
.zl-msg-t { display: grid; gap: 4px; flex: 1; min-width: 0; }
.zl-msg-t strong { font-size: calc(.95rem * var(--fs, 1)); }
.zl-msg-t span { font-size: calc(1.05rem * var(--fs, 1)); font-weight: 700; letter-spacing: .02em; overflow-wrap: anywhere; }
.zl-msg-t small { font-size: calc(.72rem * var(--fs, 1)); color: var(--med-muted); }
.zl-msg-x { flex: none; width: 34px; height: 34px; border-radius: 50%; border: 1px solid var(--med-line); background: var(--med-surface);
  color: var(--med-text); font-size: 1.3rem; line-height: 1; cursor: pointer; }
.zl-msg-x:hover, .zl-msg-x:focus-visible { border-color: #f0a33a; outline: none; }
.zl-status.on .dot { background: #22c55e; } .zl-status.old .dot { background: #f0a33a; }
.zl-meter { margin: 10px 12px 0; display: grid; gap: 6px; }
.zl-det { margin: 10px 12px 0; border: 1px solid var(--med-line); border-radius: 12px; overflow: hidden; }
.zl-det table { width: 100%; border-collapse: collapse; font-size: calc(.82rem * var(--fs, 1)); }
.zl-det th, .zl-det td { padding: 8px 12px; text-align: right; border-bottom: 1px solid var(--med-line); white-space: nowrap; }
.zl-det th:first-child, .zl-det td:first-child { text-align: left; white-space: normal; }
.zl-det th { color: var(--med-muted); font-weight: 500; font-size: calc(.74rem * var(--fs, 1)); }
.zl-det tfoot td { font-weight: 700; border-bottom: 0; background: var(--med-surface); }
.zl-sw { display: inline-block; width: 22px; height: 12px; border-radius: 3px; margin-right: 10px; vertical-align: middle; }
.zl-sw.k-hc { background: var(--med-hc); } .zl-sw.k-hp { background: var(--med-hp); } .zl-sw.k-base { background: var(--med-base, var(--med-hc)); }
.zl-sw.k-hc.tb-blue { background: var(--med-hc-blue, var(--med-hc)); } .zl-sw.k-hp.tb-blue { background: var(--med-hp-blue, var(--med-hp)); }
.zl-sw.k-hc.tb-white { background: var(--med-hc-white, var(--med-hc)); } .zl-sw.k-hp.tb-white { background: var(--med-hp-white, var(--med-hp)); }
.zl-sw.k-hc.tb-red { background: var(--med-hc-red, var(--med-hc)); } .zl-sw.k-hp.tb-red { background: var(--med-hp-red, var(--med-hp)); }
.zl-sw.zl-sub { background: #f1f5f9; box-shadow: inset 0 0 0 1px #94a3b8; }
/* colonne gauche du bloc du jour : peut rétrécir (la date passe à la ligne) sans pousser le coût hors de la carte */
.hero { grid-template-columns: minmax(0, 1fr) auto; }
/* carte étroite : le coût passe sous la consommation au lieu de serrer la date */
@container (max-width: 400px) {
  .hero { grid-template-columns: minmax(0, 1fr); }
  .hero-r { text-align: left; }
  .hero-r .cost-l { max-width: none; }
}
.zl-nav .hero-l em { font-style: normal; white-space: nowrap; }
.zl-nav { display: flex; align-items: center; gap: 6px; flex-wrap: nowrap; min-width: 0; }
.zl-nav .hero-l { min-width: 0; }
.zl-btn { border: 1px solid var(--med-line); background: var(--med-surface); color: var(--med-text); border-radius: 999px;
  min-width: 30px; height: 28px; padding: 0 9px; font: inherit; font-size: calc(.95rem * var(--fs, 1)); line-height: 1; cursor: pointer; }
.zl-btn:hover:not([disabled]), .zl-btn:focus-visible { border-color: var(--med-blue); outline: none; }
.zl-btn[disabled] { opacity: .35; cursor: default; }
.zl-btn.zl-today { font-size: calc(.72rem * var(--fs, 1)); color: var(--med-blue); padding: 0 8px; flex: none; }
.zl-btn { flex: none; }
.zl-btn.zl-cal { display: inline-flex; align-items: center; justify-content: center; padding: 0 7px; color: var(--med-blue); }
.zl-btn.zl-cal svg { width: 16px; height: 16px; fill: currentColor; }
.zl-btn.zl-cal.on { border-color: var(--med-blue); background: color-mix(in srgb, var(--med-blue) 16%, var(--med-surface)); }
/* sélecteur de période : par-dessus le haut de la carte, sur toute sa largeur */
.hero { position: relative; }
.zl-pick { position: absolute; z-index: 4; left: 8px; right: 8px; top: 52px; padding: 12px; border: 1px solid var(--med-line); border-radius: 12px;
  background: var(--med-bg); box-shadow: 0 8px 24px rgba(0, 0, 0, .35); display: flex; flex-direction: column; gap: 10px; }
.zl-pick-p { display: flex; flex-wrap: wrap; gap: 6px; }
.zl-pick-p button { border: 1px solid var(--med-line); background: var(--med-surface); color: var(--med-text); border-radius: 999px;
  padding: 4px 10px; font: inherit; font-size: calc(.76rem * var(--fs, 1)); cursor: pointer; }
.zl-pick-p button:hover, .zl-pick-p button:focus-visible { border-color: var(--med-blue); outline: none; }
.zl-pick-p button.on { border-color: var(--med-blue); color: var(--med-blue); font-weight: 700; }
.zl-pick-c { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; font-size: calc(.78rem * var(--fs, 1)); color: var(--med-muted); }
.zl-pick-c label { display: inline-flex; align-items: center; gap: 6px; }
.zl-pick-c input { font: inherit; color: var(--med-text); background: var(--med-surface); border: 1px solid var(--med-line);
  border-radius: 8px; padding: 3px 6px; color-scheme: light dark; }
.zl-pick-c .zl-btn { font-size: calc(.76rem * var(--fs, 1)); }
.zl-pick-c .zl-ok { color: var(--med-blue); }
.zl-pick-n { font-size: calc(.7rem * var(--fs, 1)); color: var(--med-muted); }
/* ligne « Compteur » rabattue : période en cours et son prix aux couleurs de la carte */
.zl-sum { --c: var(--med-hc); display: inline-block; padding: 1px 8px; border-radius: 999px; white-space: nowrap;
  background: color-mix(in srgb, var(--c) 20%, transparent); border: 1px solid color-mix(in srgb, var(--c) 60%, transparent);
  color: color-mix(in srgb, var(--c) 70%, var(--med-text)); }
.zl-sum.k-hp { --c: var(--med-hp); }
${["blue", "white", "red"].flatMap((t) => ["hc", "hp"].map((k) => `.zl-sum.k-${k}.tb-${t} { --c: var(--med-${k}-${t}, var(--med-${k})); }`)).join("\n")}
.zl-hours svg { height: 90px; }
.zl-hl { display: flex; justify-content: space-between; font-size: calc(.68rem * var(--fs, 1)); color: var(--med-muted); padding: 2px 2px 0; }
.zl-wait { font-size: calc(.78rem * var(--fs, 1)); color: var(--med-muted); padding: 10px 2px; }
.zl-row { display: flex; flex-wrap: wrap; gap: 6px; }
.zl-ratio { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 16px; margin-top: 2px; padding-top: 8px;
  border-top: 1px dashed var(--med-line); font-size: calc(.78rem * var(--fs, 1)); }
.zl-ratio-t { color: var(--med-muted); }
.zl-ratio > span[title] { display: inline-flex; align-items: baseline; gap: 6px; }
.zl-ratio small { font-size: calc(.72rem * var(--fs, 1)); color: var(--med-muted); }
.zl-ratio b { font-size: calc(.95rem * var(--fs, 1)); font-weight: 700; color: var(--med-hc-text, #8fb0f0); }
ha-card.light .zl-ratio b { color: var(--med-hc-text, #2f5fb8); }
.zl-fold { display: grid; gap: 6px; }
.zl-fold-w { margin: 10px 12px 0; }
.zl-fold-h { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 10px; border: 1px solid var(--med-line); border-radius: 10px;
  background: transparent; color: var(--med-muted); font: inherit; font-size: calc(.78rem * var(--fs, 1)); cursor: pointer; text-align: left; }
.zl-fold-h:hover, .zl-fold-h:focus-visible { border-color: var(--med-blue); color: var(--med-text); outline: none; }
.zl-fold-h em { margin-left: auto; font-style: normal; font-weight: 700; color: var(--med-text); }
.zl-fold-c { display: inline-block; transition: transform .15s; font-size: 1.1em; line-height: 1; }
.zl-fold.open .zl-fold-c { transform: rotate(90deg); }
@media (prefers-reduced-motion: reduce) { .zl-fold-c { transition: none; } }
.zl-chip.zl-more { cursor: pointer; }
.zl-chip.zl-more:hover { border-color: var(--med-blue); }
.zl-chip.zl-more:focus-visible { outline: 2px solid var(--med-blue); outline-offset: 1px; }
.zl-chip { flex: 1 1 auto; min-width: 92px; padding: 6px 10px; border-radius: 10px; border: 1px solid var(--med-line);
  background: var(--med-surface); display: flex; flex-direction: column; gap: 1px; }
.zl-chip span { font-size: calc(.7rem * var(--fs, 1)); color: var(--med-muted); white-space: nowrap; }
.zl-chip b { font-size: calc(.86rem * var(--fs, 1)); font-weight: 700; white-space: nowrap; }
.zl-chip.k-hc { border-color: color-mix(in srgb, var(--med-hc) 55%, var(--med-line)); }
.zl-chip.k-hp { border-color: color-mix(in srgb, var(--med-hp) 55%, var(--med-line)); }
/* contrat Base : l'index à la couleur des barres (base_color, sinon la couleur HC), comme sur Gaz et Eau */
.zl-chip.k-base { border-color: color-mix(in srgb, var(--med-base, var(--med-hc)) 55%, var(--med-line)); }
.zl-chip.k-base b { color: color-mix(in srgb, var(--med-base, var(--med-hc)) 65%, var(--med-text)); }
.zl-chip.k-hc b { color: var(--med-hc-text, #8fb0f0); }
.zl-chip.k-hp b { color: var(--med-hp-text, #eaa070); }
ha-card.light .zl-chip.k-hc b { color: var(--med-hc-text, #2f5fb8); }
ha-card.light .zl-chip.k-hp b { color: var(--med-hp-text, #b35619); }
.zl-chip[class*="tb-"] span::before { content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 5px; vertical-align: middle; }
.zl-chip.tb-blue span::before { background: #3b82f6; }
.zl-chip.tb-white span::before { background: #f1f5f9; box-shadow: 0 0 0 1px #94a3b8; }
.zl-chip.tb-red span::before { background: #ef4444; }
</style>`;

/** Statistiques relues toutes les 5 minutes : l'index du jour, lui, suit l'état du capteur en direct. */
const ZL_RELOAD = 5 * 60000;
const ZL_TIMEOUT = 60000;

/** Lectures partagées entre toutes les cartes ZLinky de la page (tableau de bord et aperçu de l'éditeur) :
 *  une même demande n'est envoyée qu'une fois par période de validité. L'historique de Home Assistant traite
 *  les lectures une par une : des lectures en double font attendre toutes les cartes de statistiques. */
const ZL_SHARED = new Map();
const zlShared = (key, ttl, fn) => {
  const hit = ZL_SHARED.get(key);
  if (hit && Date.now() - hit.at < ttl) return hit.promise;
  const promise = fn();
  ZL_SHARED.set(key, { at: Date.now(), promise });
  promise.catch(() => { if (ZL_SHARED.get(key)?.promise === promise) ZL_SHARED.delete(key); });
  return promise;
};

/** Consommation par jour depuis le 1er janvier de l'an dernier. Les jours terminés ne changent plus : ils
 *  sont gardés par le navigateur, et seuls les derniers jours sont redemandés (lecture lourde une seule fois). */
const ZL_DAILY_KEEP = 2;
async function zlDaily(call, ids, yearStart) {
  // v2 : l'index en fin de journée est gardé avec la consommation (correction des sauts, ZL.clean) ;
  // l'ancien format, sans index, est relu une fois puis effacé
  const key = `zlinky-card:jours:v2:${ids.join(",")}`;
  try { localStorage.removeItem(`zlinky-card:jours:v1:${ids.join(",")}`); } catch (e) { /* stockage indisponible */ }
  const today = ZL.dayOf(new Date()).getTime();
  let kept = null;
  try { kept = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { kept = null; }
  const usable = kept && kept.from <= yearStart.getTime() && kept.rows && ids.every((id) => Array.isArray(kept.rows[id]));
  // reprise : quelques jours avant le dernier jour gardé (Home Assistant peut encore compléter les dernières heures)
  const from = usable ? new Date(Math.max(kept.from, kept.through - ZL_DAILY_KEEP * ZL.DAY)) : yearStart;
  const fresh = (await call(from, "day", ["change", "state"], ids, { energy: "kWh" })) || {};
  const out = {};
  for (const id of ids) {
    const old = usable ? kept.rows[id].filter((r) => r.start < from.getTime()) : [];
    const recent = (fresh[id] || []).map((r) => ({ start: ZL.start(r).getTime(), change: r.change, state: r.state }));
    out[id] = [...old, ...recent].filter((r) => r.start >= yearStart.getTime());
  }
  // seuls les jours terminés sont gardés ; en cas de stockage plein ou indisponible, tout est relu la fois suivante
  try {
    const rows = Object.fromEntries(ids.map((id) => [id, out[id].filter((r) => r.start < today)]));
    localStorage.setItem(key, JSON.stringify({ from: yearStart.getTime(), through: today, rows }));
  } catch (e) { /* stockage indisponible */ }
  return out;
}

class ZlinkyCard extends LinkyLook {
  static getConfigElement() {
    return document.createElement("zlinky-card-editor");
  }

  /** Repère les index du LiXee. ZHA : tier1 à tier6 summation delivered (Tempo : HC bleu, HP bleu, HC blanc,
   *  HP blanc, HC rouge, HP rouge) ; Zigbee2MQTT : hchc / hchp, bbrhcjb … bbrhpjr, base. */
  static getStubConfig(hass) {
    const ids = zlEnergyIds(hass).filter((id) => /linky|lixee|teleinfo|tic/i.test(id));
    const pick = (re) => ids.find((id) => re.test(id)) || "";
    const tier = (n) => pick(new RegExp(`(tier_?${n}_summation|summation_delivered_tier_?${n}|tier_?${n}$)`, "i"));
    const all = Object.keys(hass?.states || {}).filter((id) => /linky|lixee|teleinfo|tic/i.test(id));
    const find = (re) => all.find((id) => re.test(id)) || "";
    // puissance apparente (ZHA apparent_power, Zigbee2MQTT SINSTS en mode standard, PAPP en mode historique)
    // et période en cours (LTARF en mode standard, PTEC en mode historique)
    const out = {
      // triphasé : le total (SINSTS) plutôt que la phase 1 (SINSTS1)
      power_entity: find(/sinsts$|total_apparent_power/i) || find(/apparent_power|sinsts|papp|puissance_apparente/i),
      tariff_entity: "",
      // courant, tension, puissance maximale du jour (SMAXSN, pas celle de la veille SMAXSN-1)
      current_entity: find(/irms1?$|rms_current|_iinst$|courant/i),
      voltage_entity: find(/urms1?$|rms_voltage|tension/i),
      max_power_entity: find(/smaxsn$|smaxn$|pmax$/i) || find(/smaxsn_?1$/i),
      // puissance active moyenne sur 30 minutes (CCASN) et celle des 30 minutes précédentes (CCASN-1)
      ccasn_entity: find(/ccasn$/i),
      ccasn_prev_entity: find(/ccasn_?1$/i),
      // messages du fournisseur ou du distributeur affichés par le compteur (MSG1, MSG2)
      message_entity: find(/message_?1$|msg_?1$/i),
      message2_entity: find(/message_?2$|msg_?2$/i),
    };
    // Période en cours : le capteur dont l'état ressemble à « HP BLEU », « HCJB »… (Zigbee2MQTT nomme parfois
    // current_tarif le nom de l'option, TEMPO, et current_price la période en cours)
    const periods = all.filter((id) => /ltarf|ptec|tarif|price|periode/i.test(id));
    // ZHA : active_register_tier_delivered donne le numéro de l'index en cours (1 = HC, 2 = HP…)
    out.tariff_entity = periods.find((id) => /\bH[CP]|^H[CP]/i.test(String(hass.states[id]?.state || "")))
      || find(/ltarf|ptec/i) || find(/active_register_tier/i);
    // Zigbee2MQTT : mode historique (BBRHCJB…) ou mode standard (index nommés « HC BLEU »…)
    const z2m = {
      hc_blue: /bbrhcjb|hc_?bleu|hcjb/i, hp_blue: /bbrhpjb|hp_?bleu|hpjb/i,
      hc_white: /bbrhcjw|hc_?blanc|hcjw/i, hp_white: /bbrhpjw|hp_?blanc|hpjw/i,
      hc_red: /bbrhcjr|hc_?rouge|hcjr/i, hp_red: /bbrhpjr|hp_?rouge|hpjr/i,
    };
    // Zigbee2MQTT, mode standard : index fournisseur EASF01 à EASF06 (Tempo : HC bleu, HP bleu, HC blanc,
    // HP blanc, HC rouge, HP rouge ; HC/HP : EASF01 et EASF02 seulement, les suivants restent à 0) ; Base : EAST
    const easf = (n) => pick(new RegExp(`easf0?${n}$`, "i"));
    if (easf(1) && easf(2)) {
      const used = [3, 4, 5, 6].some((n) => Number(hass.states[easf(n)]?.state) > 0);
      if (used) {
        ZL_TEMPO_PARTS.forEach((p, i) => { out[p.conf] = easf(i + 1); });
        return out;
      }
      return { ...out, hc_entity: easf(1), hp_entity: easf(2) };
    }
    if (tier(6) || pick(z2m.hp_red)) {
      ZL_TEMPO_PARTS.forEach((p, i) => { out[p.conf] = tier(i + 1) || pick(z2m[p.key]); });
      return out;
    }
    const hc = tier(1) || pick(/hchc|_hc$|heures_creuses/i);
    const hp = tier(2) || pick(/hchp|_hp$|heures_pleines/i);
    if (hc && hp) return { ...out, hc_entity: hc, hp_entity: hp };
    return { ...out, base_entity: pick(/summation_delivered|_east$|base|index/i) };
  }

  setConfig(config) {
    const c = { ...ZL_DEFAULTS, ...(config || {}) };
    if (!ZL_TEMPO_PARTS.some((p) => c[p.conf]) && !(c.hc_entity && c.hp_entity) && !c.base_entity) {
      throw new Error("Indiquez les index du ZLinky : Tempo (hc_blue_entity … hp_red_entity), heures creuses et heures pleines (hc_entity, hp_entity), ou Base (base_entity).");
    }
    // Contrat Tempo : couleurs des jours affichées (pastilles du graphique, détail), sauf si coupé dans la configuration
    if (ZL_TEMPO_PARTS.some((p) => c[p.conf]) && !("show_tempo" in (config || {}))) c.show_tempo = true;
    // deux anciennes sections fermées au départ : la section regroupée l'est aussi
    if (!("meter_open" in (config || {})) && c.live_open === false && c.index_open === false) c.meter_open = false;
    this._config = { ...c, days: Number(c.days || ZL_DEFAULTS.days) };
    this._baseConfig = this._config;
    this._sig = null;
    // un réglage d'affichage ne relit pas les statistiques : seulement un changement des capteurs lus
    const dataKey = this._dataKey();
    if (dataKey !== this._lastDataKey) {
      this._lastDataKey = dataKey;
      this._selected = 0;
      this._stats = null;
      this._hours = {};
      this._curves = {};
      this._live = [];
      this._loadedAt = 0;
    }
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this._bindTips();
      // case de « Compteur » : fiche du capteur (historique), au clic ou avec Entrée / Espace
      const moreInfo = (el) => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: el.dataset.entity }, bubbles: true, composed: true }));
      this.shadowRoot.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape" && this._pickOpen) { this._pickOpen = false; this._render(true); this.shadowRoot.querySelector("[data-pick]")?.focus(); return; }
        if (ev.key === "Enter" && ev.target.closest?.(".zl-pick input")) { ev.preventDefault(); this._setSpan("custom"); return; }
        const more = ev.target.closest?.(".zl-more");
        if (more && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); moreInfo(more); }
      });
      this.shadowRoot.addEventListener("click", (ev) => {
        const more = ev.target.closest(".zl-more");
        if (more) { moreInfo(more); return; }
        // sections rabattables (« En direct », « Index du compteur ») : état retenu par le navigateur
        // durée de l'historique choisie sur la carte
        const range = ev.target.closest("[data-days]");
        if (range) {
          this._range = { v: Number(range.dataset.days), cfg: Number(this._config.days) || 14 };
          try { localStorage.setItem("zlinky-card:jours", JSON.stringify(this._range)); } catch (e) { /* stockage indisponible */ }
          this._render(true);
          return;
        }
        const fold = ev.target.closest("[data-fold]");
        if (fold) {
          const k = fold.dataset.fold;
          // choix lié au réglage du moment : changer le réglage dans l'éditeur reprend la main
          this._folds = { ...this._folds, [k]: { open: !this._isOpen(k), cfg: this._config[`${k}_open`] !== false } };
          try { localStorage.setItem("zlinky-card:sections", JSON.stringify(this._folds)); } catch (e) { /* stockage indisponible */ }
          this._render(true);
          return;
        }
        // fermeture du message du compteur : il ne revient que si son texte change
        if (ev.target.closest("[data-msg-close]")) {
          this._msgClosed = this._msgText || "";
          if (!this._config.message_test) { try { localStorage.setItem("zlinky-card:message-ferme", this._msgClosed); } catch (e) { /* stockage indisponible */ } }
          this._render(true);
          return;
        }
        // ‹ › : jour précédent / suivant ; « Aujourd'hui » : retour au jour en cours
        // sélecteur de période : ouverture, raccourcis, dates « du … au … »
        if (ev.target.closest("[data-pick]")) {
          this._pickOpen = !this._pickOpen;
          this._render(true);
          if (this._pickOpen) this.shadowRoot.querySelector(".zl-pick button.on, .zl-pick button")?.focus();
          return;
        }
        const sp = ev.target.closest("[data-span]");
        if (sp) { this._setSpan(sp.dataset.span); return; }
        if (ev.target.closest(".zl-pick")) return;
        // graphique de la période sur plus de 62 jours : clic sur un mois = ce mois
        const mo = ev.target.closest("[data-mo]");
        if (mo) {
          const [y, m] = mo.dataset.mo.split("-").map(Number);
          this._span = { k: null, from: new Date(y, m - 1, 1), to: new Date(y, m, 0), unit: "month" };
          this._render(true);
          return;
        }
        const nav = ev.target.closest("[data-nav]");
        if (nav && this._span && nav.dataset.nav !== "today") {
          this._span = this._spanShift(this._span, nav.dataset.nav === "prev" ? -1 : 1);
          this._render(true);
          return;
        }
        if (nav) {
          this._span = null;
          this._pickOpen = false;
          const max = Math.max(0, (this._all?.length || 1) - 1);
          const n = nav.dataset.nav;
          this._selected = n === "today" ? 0 : n === "prev" ? Math.min(max, this._selected + 1) : Math.max(0, this._selected - 1);
          this._render(true);
          this._loadHours();
          return;
        }
        const t = ev.target.closest("[data-i]");
        if (!t) return;
        if (Number(t.dataset.i) < 0) return;
        this._selected = Number(t.dataset.i);
        this._span = null;
        this._render(true);
        this._loadHours();
      });
    }
    this._render(true);
  }

  set hass(hass) {
    this._hass = hass;
    if (this._baseConfig) this._config = zlPhases(withAliases(this._baseConfig, hass), hass);
    this._pushLive();
    if (!this._loading && Date.now() - this._loadedAt > ZL_RELOAD) this._load();
    this._render(false);
  }

  connectedCallback() {
    clearInterval(this._tick);
    clearInterval(this._minute);
    this._tick = setInterval(() => { if (this._hass) this._load(); }, ZL_RELOAD);
    // « il y a … min » avance même quand le ZLinky n'envoie plus rien
    this._minute = setInterval(() => this._render(false), 60000);
  }

  disconnectedCallback() {
    clearInterval(this._tick);
    clearInterval(this._minute);
  }

  /** Ce qui est lu dans l'historique : index, puissance, prix du tableau Énergie. */
  _dataKey() {
    const c = this._config;
    return JSON.stringify([this._parts().map((p) => p.id), c.show_power !== false ? c.power_entity : "",
      !!(c.show_cost && c.energy_prices !== false), c.price_prefix, c.temperature_entity]);
  }

  /** Index lus : Tempo (jusqu'à 6), sinon HC et HP, sinon Base. */
  _parts() {
    const c = this._config;
    const tempo = ZL_TEMPO_PARTS.filter((p) => c[p.conf]).map((p) => ({ ...p, id: c[p.conf] }));
    if (tempo.length) return tempo;
    if (c.hc_entity && c.hp_entity) return [{ key: "hc", kind: "hc", color: null, id: c.hc_entity }, { key: "hp", kind: "hp", color: null, id: c.hp_entity }];
    return [{ key: "base", kind: "base", color: null, id: c.base_entity }];
  }

  /** Statistiques par jour (depuis le 1er janvier de l'an dernier), par heure (hier et aujourd'hui),
   *  pic de puissance par jour, et prix du tableau Énergie. */
  async _load() {
    if (!this._hass || !this._config) return;
    this._loading = true;
    try {
      const now = new Date();
      const parts = this._parts();
      const list = parts.map((p) => p.id);
      const yearStart = new Date(now.getFullYear() - 1, 0, 1);
      const yesterday = new Date(ZL.dayOf(now).getTime() - ZL.DAY);
      // délai maximal : si l'historique de Home Assistant ne répond plus, la carte le dit et réessaie
      // au prochain cycle au lieu d'attendre indéfiniment
      const timed = (promise) => Promise.race([promise, new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Home Assistant ne répond pas (historique occupé), nouvel essai dans 5 minutes")), ZL_TIMEOUT))]);
      const call = (start, period, types, statistic_ids, units) => timed(
        this._hass.callWS({
          type: "recorder/statistics_during_period",
          start_time: start.toISOString(),
          end_time: now.toISOString(),
          statistic_ids,
          period,
          types,
          ...(units ? { units } : {}),
        }));
      // une lecture à la fois (pas en parallèle) : les autres cartes de statistiques passent entre deux
      const ttl = ZL_RELOAD - 30000;
      const ids = list.join(",");
      const daily = await zlShared(`jours|${ids}`, ttl, () => zlDaily(call, list, yearStart));
      const hourly = await zlShared(`heures|${ids}`, ttl, () => call(yesterday, "hour", ["change", "state"], list, { energy: "kWh" }));
      let power = null;
      const pw = this._config.power_entity;
      if (pw && this._config.show_power !== false) {
        const from = new Date(ZL.dayOf(now).getTime() - 31 * ZL.DAY);
        power = await zlShared(`pic|${pw}`, ttl, () => call(from, "day", ["max"], [pw])).catch(() => null);
      }
      // température extérieure par jour (moyenne, minimum, maximum), pour la courbe de l'historique
      const te = this._config.temperature_entity;
      const temps = te ? await zlShared(`temp|${te}`, ttl, () => call(new Date(ZL.dayOf(now).getTime() - 32 * ZL.DAY), "day", ["mean", "min", "max"], [te])).catch(() => null) : null;
      let prefs = null;
      if (this._config.show_cost && this._config.energy_prices !== false) {
        prefs = await zlShared("prix", ttl, () => this._hass.callWS({ type: "energy/get_prefs" })).catch(() => null);
      }
      const costs = prefs ? await this._loadCosts(call, parts, prefs, yearStart, yesterday, ttl) : null;
      this._stats = { costs, daily: daily || {}, hourly: hourly || {}, power: power?.[pw] || [], temps: te ? temps?.[te] || [] : null, prefs, parts, at: now };
      this._error = null;
    } catch (e) {
      this._error = e?.message || String(e);
    }
    this._loading = false;
    this._loadedAt = Date.now();
    this._render(true);
  }

  _signature() {
    const c = this._config;
    const ids = [...this._parts().map((p) => p.id), c.power_entity, c.tariff_entity, c.current_entity, c.voltage_entity,
      c.max_power_entity, c.lqi_entity, c.ccasn_entity, c.ccasn_prev_entity, c.message_entity, c.message2_entity,
      c.tempo_today, c.tempo_tomorrow, c.ecowatt, ...Object.values(c._phases || {}).flat().filter(Boolean)];
    ids.push(c.message_test ? "test" : "", this._msgClosed || "");
    const minute = c.show_status !== false ? Math.floor(Date.now() / 60000) : "";
    return `${minute}|${tempoNight()}|${c.theme}|${this._hass?.themes?.darkMode}|${this._loadedAt}|` + ids.map((id) => this._state(id)?.last_updated || "-").join("|");
  }

  /** Jours, du plus récent (aujourd'hui, en direct) au plus ancien. Chaque jour garde la consommation de
   *  chaque index (parts) pour le coût, et sa couleur Tempo (index de la couleur qui a tourné ce jour-là). */
  _days() {
    const s = this._stats;
    const now = new Date();
    const today = ZL.dayOf(now);
    const byDay = new Map();
    const day = (k, date) => {
      if (!byDay.has(k)) byDay.set(k, { date, total: null, hc: null, hp: null, mp: null, mpTime: null, mpOver: false, tempo: null, offerCost: null, parts: {} });
      return byDay.get(k);
    };
    const add = (d, part, value) => {
      d.parts[part.key] = (d.parts[part.key] || 0) + value;
      if (part.kind === "base") d.total = (d.total || 0) + value;
      else d[part.kind] = (d[part.kind] || 0) + value;
    };
    for (const part of s.parts) {
      for (const row of ZL.clean(s.daily[part.id], 24)) {
        const d = ZL.dayOf(ZL.start(row));
        if (d >= today || !Number.isFinite(row.change)) continue;
        add(day(ZL.key(d), d), part, row.change);
      }
    }
    // Aujourd'hui : heures déjà enregistrées + écart entre l'index actuel et la dernière heure enregistrée
    const t = day(ZL.key(today), today);
    t.today = true;
    let sameTime = 0;
    const dayAgo = now.getTime() - ZL.DAY;
    // Index qui tourne en ce moment : écart depuis la dernière heure enregistrée, sinon consommation de cette heure-là
    let active = null, activeRate = 0;
    const nowParts = [];
    for (const part of s.parts) {
      let sum = 0, last = null;
      for (const row of ZL.clean(s.hourly[part.id], 1)) {
        const at = ZL.start(row);
        if (at >= today) { if (Number.isFinite(row.change)) sum += row.change; }
        else if (at.getTime() + 3600000 <= dayAgo && Number.isFinite(row.change)) sameTime += row.change;
        last = row;
      }
      const cur = ZL.kwh(this._state(part.id));
      // écart depuis la dernière heure enregistrée : ignoré s'il est impossible (index mal lu en ce moment ou à cette heure-là)
      let delta = cur !== null && last && Number.isFinite(last.state) ? Math.max(0, cur - last.state) : 0;
      if (delta > ZL.MAX_KWH_H * 2) delta = 0;
      if (delta && ZL.start(last).getTime() + 3600000 >= today.getTime()) { sum += delta; nowParts.push({ part, delta }); }
      const rate = delta || (last && Number.isFinite(last.change) ? last.change : 0);
      if (rate > activeRate) { activeRate = rate; active = part; }
      if (sum > 0 || part.kind !== "base" || !s.parts.some((p) => p.color)) add(t, part, sum);
    }
    this._yesterdaySameTime = sameTime;
    // heure en cours, pas encore enregistrée par Home Assistant : sa barre dans le graphique heure par heure
    this._hourNow = nowParts;
    this._activePart = s.parts.length > 1 ? active : null;
    // Coûts enregistrés par Home Assistant (seulement si l'index n'a pas de prix à lui, voir _loadCosts)
    for (const [k, id] of Object.entries(s.costs?.ids || {})) {
      const put = (d, v) => { d.partCosts = d.partCosts || {}; d.partCosts[k] = (d.partCosts[k] || 0) + v; };
      for (const row of s.costs.daily[id] || []) {
        const d = ZL.dayOf(ZL.start(row));
        if (d < today && Number.isFinite(row.change) && byDay.has(ZL.key(d))) put(byDay.get(ZL.key(d)), row.change);
      }
      let lastCost = null;
      for (const row of s.costs.hourly[id] || []) {
        if (ZL.start(row) >= today && Number.isFinite(row.change)) put(t, row.change);
        lastCost = row;
      }
      // depuis la dernière heure enregistrée (pas au-delà de minuit : ce serait le coût d'hier)
      const cur = Number(this._state(id)?.state);
      if (lastCost && Number.isFinite(cur) && Number.isFinite(lastCost.state) && ZL.start(lastCost).getTime() + 3600000 >= today.getTime()) put(t, Math.max(0, cur - lastCost.state));
    }
    // Pic de puissance apparente par jour
    const unit = this._state(this._config.power_entity)?.attributes?.unit_of_measurement;
    const subPower = MED.num(this._config.subscribed_power);
    for (const row of s.power || []) {
      const d = ZL.dayOf(ZL.start(row));
      const mp = ZL.kva(row.max, unit);
      if (mp === null || !byDay.has(ZL.key(d))) continue;
      const x = byDay.get(ZL.key(d));
      x.mp = mp;
      x.mpOver = subPower ? mp > subPower : false;
    }
    const all = [...byDay.values()].sort((a, b) => b.date - a.date);
    all.forEach((d) => {
      if (d.total === null && d.hc !== null && d.hp !== null) d.total = d.hc + d.hp;
      // Couleur Tempo du jour : celle de ses heures pleines. Le jour Tempo va de 6 h à 6 h le lendemain :
      // de minuit à 6 h, ce sont les heures creuses de la veille (autre couleur possible, souvent la plus
      // grosse part quand on décale sa consommation la nuit), alors que les heures pleines (6 h-22 h) sont
      // toujours celles du jour. Sans heures pleines, l'index qui a le plus tourné.
      let best = 0, bestHp = 0, hpColor = null;
      for (const part of s.parts) {
        const v = d.parts[part.key] || 0;
        if (!part.color) continue;
        if (part.kind === "hp" && v > bestHp) { bestHp = v; hpColor = part.color; }
        if (v > best) { best = v; d.tempo = part.color; }
      }
      if (hpColor) d.tempo = hpColor;
    });
    // Aujourd'hui : la période en cours du ZLinky (HPJB…) fait foi, le jour Tempo commençant à 6 h
    t.tempo = this._activePart?.color || zlColor(this._state(this._config.tariff_entity)?.state) || t.tempo;
    return all;
  }

  /** Totaux et comparaisons jusqu'à hier (jours complets), au format des attributs de MyElectricalData :
   *  les cases les reprennent telles quelles. Une période de comparaison n'est retenue que si les statistiques
   *  la couvrent presque entièrement (au moins 90 % des jours) : pas de « 0 kWh » ni de « +88 % » trompeurs. */
  /** Semaine en cours et semaine dernière : le compteur est lu en direct, aujourd'hui compte dans la semaine. */
  _weekTiles(a) {
    const short = (d) => d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
    const mon = a.week_monday, from = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() - 7), to = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() - 1);
    const wEvo = a.current_week_done !== null && a.last_week_same ? ((a.current_week_done - a.last_week_same) / a.last_week_same) * 100 : null;
    const wNote = a.current_week_done === null ? "aujourd'hui, en cours"
      : wEvo !== null ? `Jusqu'à hier : ${fmt(a.current_week_done, 0)} kWh<br>Semaine dernière : ${fmt(a.last_week_same, 0)} kWh` : "aujourd'hui compris";
    return this._tile("Semaine en cours", fmt(a.current_week, 0), "kWh", wEvo, wNote, wEvo !== null ? " jusqu'à hier" : "")
      + this._tile("Semaine dernière", fmt(a.last_week, 0), "kWh", null, `Du ${short(from)} au ${short(to)}`);
  }

  _aggregates(all) {
    const now = new Date();
    const today = new Date(ZL.dayOf(now).getTime() - ZL.DAY); // hier : dernier jour complet
    const sum = (from, to, cover = 0) => {
      const sel = all.filter((d) => !d.today && d.total !== null && d.date >= from && d.date <= to);
      const span = Math.round((ZL.dayOf(to) - ZL.dayOf(from)) / ZL.DAY) + 1;
      if (!sel.length || sel.length < cover * span) return null;
      return sel.reduce((t, d) => t + d.total, 0);
    };
    const y = now.getFullYear(), m = now.getMonth();
    const lastDayLy = new Date(y - 1, today.getMonth(), today.getDate());
    const evo = (cur, ref) => (cur !== null && ref ? ((cur - ref) / ref) * 100 : null);
    const lm = sum(new Date(y, m - 1, 1), new Date(y, m, 0));
    const lmLy = sum(new Date(y - 1, m - 1, 1), new Date(y - 1, m, 0), 0.9);
    const cy = sum(new Date(y, 0, 1), today);
    const cyLy = sum(new Date(y - 1, 0, 1), lastDayLy, 0.9);
    const last30 = all.filter((d) => !d.today && d.hc !== null && d.hp !== null).slice(0, 30);
    const hcs = last30.reduce((t, d) => t + d.hc, 0), hps = last30.reduce((t, d) => t + d.hp, 0);
    // semaine du lundi à maintenant (aujourd'hui compris) ; comparaison sur les jours complets seulement, donc pas le lundi.
    // jours comptés au calendrier : une semaine de changement d'heure ne décale rien
    const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
    const day0 = ZL.dayOf(now), yest = plus(day0, -1), wMon = plus(day0, -((day0.getDay() + 6) % 7));
    const wDone = yest >= wMon ? sum(wMon, yest) : null;
    const wLive = all.find((d) => d.today)?.total ?? null;
    const wSame = yest >= wMon && sum(wMon, yest, 1) !== null ? sum(plus(wMon, -7), plus(yest, -7), 1) : null;
    return {
      week_monday: wMon,
      current_week: wDone === null && wLive === null ? null : (wDone || 0) + (wLive || 0),
      current_week_done: wDone,
      last_week_same: wSame,
      last_week: sum(plus(wMon, -7), plus(wMon, -1)),
      current_month: sum(new Date(y, m, 1), today),
      current_month_last_year: sum(new Date(y - 1, m, 1), new Date(y - 1, m + 1, 0), 0.9),
      last_month: lm,
      last_month_last_year: lmLy,
      monthly_evolution: evo(lm, lmLy),
      current_year: cy,
      current_year_last_year: cyLy,
      yearly_evolution: evo(cy, cyLy),
      peak_offpeak_percent: hcs + hps > 0 ? (hps / (hcs + hps)) * 100 : null,
    };
  }

  /** Prix de chaque index dans le tableau Énergie. shared : index qui se partagent un même capteur de prix (« prix actuel »).
   *  Ce capteur donne le prix du moment, pas celui de l'index ni celui des jours passés : il ne sert pas au calcul. */
  _energySources(parts, prefs) {
    const sources = {}, count = {}, shared = new Set();
    for (const p of parts) {
      const src = prefs ? ZL.energySource(prefs, p.id) : null;
      sources[p.key] = src;
      if (src?.entity) count[src.entity] = (count[src.entity] || 0) + 1;
    }
    for (const p of parts) if (count[sources[p.key]?.entity] > 1) shared.add(p.key);
    return { sources, shared };
  }

  /** Prix Tempo propre à un index : capteurs price_prefix, sinon ceux d'EDF, de MyElectricalData ou de Linky TIC s'ils existent. */
  _tempoPrice(part) {
    const id = this._tempoPriceEntity(part);
    return id ? positivePrice(this._state(id)?.state) : null;
  }

  /** Capteur de prix Tempo de l'index (le premier qui donne un prix), ou "" s'il n'y en a pas. */
  _tempoPriceEntity(part) {
    for (const pre of new Set([this._config.price_prefix, ...PRICE_PREFIXES])) {
      const id = priceId(this._hass?.states, pre, part.color, part.kind);
      if (id && positivePrice(this._state(id)?.state) !== null) return id;
    }
    return "";
  }

  /** Coûts enregistrés par Home Assistant (au prix de chaque instant), pour les seuls index sans prix utilisable :
   *  capteur de prix partagé, et pas de prix saisi ni de prix Tempo. */
  async _loadCosts(call, parts, prefs, yearStart, yesterday, ttl) {
    const { sources, shared } = this._energySources(parts, prefs);
    const manual = manualPrices(this._config);
    const need = parts.filter((p) => shared.has(p.key) && !(manual && !p.color && (p.kind === "base" ? manual.base : manual[p.kind]) !== null)
      && !(p.color && this._tempoPrice(p) !== null));
    if (!need.length) return null;
    const info = await zlShared("cout-capteurs", ttl, () => this._hass.callWS({ type: "energy/info" })).catch(() => null);
    const ids = {};
    for (const p of need) {
      const id = sources[p.key].statCost || info?.cost_sensors?.[p.id];
      if (id) ids[p.key] = id;
    }
    const list = Object.values(ids);
    if (!list.length) return null;
    const k = list.join(",");
    const daily = await zlShared(`couts-jours|${k}`, ttl, () => call(yearStart, "day", ["change"], list)).catch(() => null);
    const hourly = await zlShared(`couts-heures|${k}`, ttl, () => call(yesterday, "hour", ["change", "state"], list)).catch(() => null);
    return daily && hourly ? { ids, daily, hourly } : null;
  }

  /** Coût d'un index pour un jour : énergie × prix de l'index, sinon coût enregistré par Home Assistant, sinon null. */
  _partDayCost(d, part, prices) {
    const price = prices?.[part.key];
    if (price !== null && price !== undefined) return (d.parts?.[part.key] || 0) * price;
    return d.partCosts?.[part.key] ?? null;
  }

  /** Prix de chaque index : saisi dans la carte (HC, HP, Base) d'abord, puis tableau Énergie, puis, pour Tempo,
   *  les capteurs de prix Tempo (price_prefix, comme la carte Enedis Linky New). */
  _partPrices() {
    const c = this._config;
    const manual = manualPrices(c);
    const prefs = c.energy_prices !== false ? this._stats?.prefs : null;
    const { sources, shared } = this._energySources(this._stats.parts, prefs);
    const out = {};
    const used = new Set();
    this._livePrice = null;
    this._priceEntity = {};
    for (const part of this._stats.parts) {
      let price = null, from = null;
      if (manual && !part.color) {
        price = part.kind === "base" ? manual.base : manual[part.kind];
        from = "card";
      }
      const src = sources[part.key];
      if (price === null && src) {
        const now = src.entity ? positivePrice(this._state(src.entity)?.state) : null;
        if (shared.has(part.key)) this._livePrice = now;
        else { price = now ?? src.number; from = "energy"; if (now !== null) this._priceEntity[part.key] = src.entity; }
      }
      if (price === null && part.color) {
        price = this._tempoPrice(part); from = "tempo";
        if (price !== null) this._priceEntity[part.key] = this._tempoPriceEntity(part);
      }
      // Contrat Base lu sur les index HC / HP : le prix Base saisi vaut pour les deux, faute de mieux
      if (price === null && !part.color && manual?.base && !this._stats.costs?.ids[part.key]) { price = manual.base; from = "card"; }
      out[part.key] = price;
      if (price !== null) used.add(from);
      else if (this._stats.costs?.ids[part.key]) used.add("cost");
    }
    this._priceSource = [...used];
    return out;
  }

  /** Coût d'un jour : somme des index × leur prix ; inconnu si un index qui a tourné n'a pas de prix. */
  _partCost(d, prices) {
    let cost = 0, any = false;
    for (const part of this._stats.parts) {
      const v = d.parts[part.key];
      if (!v) continue;
      const x = this._partDayCost(d, part, prices);
      if (x === null) return null;
      cost += x;
      any = true;
    }
    return any ? cost : d.total === 0 ? 0 : null;
  }

  _render(force) {
    if (!this._config || !this._hass || !this.shadowRoot) return;
    if (!force && this._pickOpen) return;
    const sig = this._signature();
    if (!force && sig === this._sig) return;
    this._sig = sig;
    const c = this._config;
    const mode = themeClass(c.theme, this._hass);
    const missing = this._parts().map((p) => p.id).filter((id) => !this._state(id));
    if (missing.length) {
      // index du ZLinky trouvés dans Home Assistant, pour aider à choisir
      const found = zlEnergyIds(this._hass).filter((id) => /linky|lixee|teleinfo|tic/i.test(id)).slice(0, 12);
      this._paint(`${STYLE}<ha-card class="${mode}"><div class="empty">
        <strong>Entité introuvable : ${esc(missing.join(", "))}</strong>
        <span>Choisissez les index du ZLinky dans l'éditeur de la carte : Tempo (6 index), heures creuses et heures pleines, ou Base.</span>
        ${found.length ? `<span>Index trouvés : ${found.map((id) => `<code>${esc(id)}</code>`).join(", ")}</span>` : ""}</div></ha-card>`);
      return;
    }
    if (!this._stats) {
      this._paint(`${STYLE}<ha-card class="${mode}"><div class="empty">
        <strong>${this._error ? "Statistiques illisibles" : "Lecture des statistiques…"}</strong>
        ${this._error ? `<span>${esc(this._error)}</span>` : ""}</div></ha-card>`);
      return;
    }
    const all = this._days();
    const a = this._aggregates(all);
    const base = all.some((d) => d.total !== null) && !all.some((d) => d.hc !== null && d.hp !== null);
    this._base = base;
    const prices = c.show_cost ? this._partPrices() : null;
    const sub = c.show_cost ? positivePrice(c.subscription_price) : null;
    this._subscription = sub;
    all.forEach((d) => {
      d.est = null;
      d.costEst = null;
      d.cost = prices ? this._partCost(d, prices) : null;
      if (sub !== null && d.date) {
        const full = sub / new Date(d.date.getFullYear(), d.date.getMonth() + 1, 0).getDate();
        // aujourd'hui : abonnement au prorata de l'heure
        d.sub = d.today ? (full * (Date.now() - d.date.getTime())) / ZL.DAY : full;
        if (d.cost !== null) d.cost += d.sub;
      }
    });
    const shown = all.slice(0, Math.max(1, Math.min(this._viewDays(), all.length)));
    this._all = all;
    if (this._selected >= all.length) this._selected = 0;
    if (c.show_period_picker === false) this._span = null;
    const span = this._span ? this._spanSum(this._span.from, this._span.to) : null;
    this._paint(`${STYLE}${ZL_STYLE}<ha-card class="${mode}"${hcHpStyle(c)}>
      ${this._message()}
      ${this._header(null)}
      ${span ? this._spanHero(span) : this._zlHero(all[this._selected], all[this._selected + 1])}
      ${span ? this._spanChart(span) : this._hoursChart(all[this._selected])}
      ${c.show_details !== false ? this._details(span || all[this._selected], prices) : ""}
      ${c.show_meter !== false ? this._meter(prices) : ""}
      ${c.show_totals === false ? "" : this._fold("totals", "Semaine, mois et année",
        [a.current_month !== null ? `${cap(new Date().toLocaleDateString("fr-FR", { month: "long" }))} ${fmt(a.current_month, 0)} kWh` : "",
          a.current_year !== null ? `Année ${fmt(a.current_year, 0)} kWh` : ""].filter(Boolean).join(" · "),
        this._tiles(a, all.filter((d) => !d.today)))}
      ${c.show_chart === false ? "" : this._fold("chart", "Historique",
        `${shown.length} jours · ${fmt(shown.reduce((t, d) => t + (d.total || 0), 0), 0)} kWh`, this._chart(shown))}
      ${c.show_power !== false ? this._power(shown) : ""}
      ${this._ecowatt()}
      ${this._zlFooter(all[1])}
    </ha-card>`);
    this._afterRender();
  }

  /** Tempo : consommation du jour découpée par index réel, dans l'ordre des index (bleu, blanc, rouge ; HC puis HP).
   *  null hors Tempo, si le jour n'a pas de détail, ou avec chart_split: false. */
  _daySegments(d) {
    if (this._config.chart_split === false || !this._stats || !d.parts) return null;
    const parts = this._stats.parts.filter((p) => p.color);
    if (!parts.length) return null;
    const segs = parts.map((p) => ({ kind: p.kind, color: p.color, v: d.parts[p.key] || 0 })).filter((s) => s.v > 0);
    return segs.length ? segs : null;
  }

  /** Aujourd'hui, en direct, comparé à hier à la même heure. */
  /** Barre du haut : ‹ jour ou période › , calendrier (sélecteur de période) et retour à aujourd'hui. */
  _navBar({ label, title, live, unit, noPrev, noNext, today }) {
    const pick = this._config.show_period_picker !== false;
    return `<div class="zl-nav">
          <button class="zl-btn" data-nav="prev" title="${unit} précédent${unit === "Période" || unit === "Semaine" ? "e" : ""}" aria-label="${unit} précédent${unit === "Période" || unit === "Semaine" ? "e" : ""}"${noPrev ? " disabled" : ""}>‹</button>
          <span class="hero-l" title="${esc(title)}">${esc(label)}${live ? " <em>· en cours</em>" : ""}</span>
          <button class="zl-btn" data-nav="next" title="${unit} suivant${unit === "Période" || unit === "Semaine" ? "e" : ""}" aria-label="${unit} suivant${unit === "Période" || unit === "Semaine" ? "e" : ""}"${noNext ? " disabled" : ""}>›</button>
          ${pick ? `<button class="zl-btn zl-cal${this._pickOpen ? " on" : ""}" data-pick title="Choisir un jour ou une période" aria-label="Choisir un jour ou une période" aria-expanded="${!!this._pickOpen}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zM5 8V6h14v2H5zm2 4h5v5H7v-5z"/></svg></button>` : ""}
          ${today ? `<button class="zl-btn zl-today" data-nav="today">Aujourd'hui</button>` : ""}
        </div>${pick && this._pickOpen ? this._picker() : ""}`;
  }

  /** Barre HC / HP du jour ou de la période, avec ses deux couleurs (bar_hc_color, bar_hp_color, sinon celles de la carte). */
  _splitBar(day) {
    const split = day.hc !== null && day.hp !== null && day.hc + day.hp > 0;
    if (!split) return "";
    const barHc = cssColor(this._config.bar_hc_color), barHp = cssColor(this._config.bar_hp_color);
    const bg = (col) => (col ? `;background:${col}` : "");
    const fg = (col) => (col ? ` style="color:color-mix(in srgb, ${col} 65%, var(--med-text))"` : "");
    const hcPct = (day.hc / (day.hc + day.hp)) * 100;
    return `<div class="split${TEMPO[day.tempo] ? ` tb-${day.tempo}` : ""}"><div class="bar"><i class="hc" style="width:${hcPct}%${bg(barHc)}"></i><i class="hp" style="width:${100 - hcPct}%${bg(barHp)}"></i></div>
           <div class="split-l"><span class="k-hc"${fg(barHc)}>Heures creuses ${fmt(day.hc, 2)} kWh</span><span class="k-hp"${fg(barHp)}>Heures pleines ${fmt(day.hp, 2)} kWh</span></div></div>`;
  }

  _zlHero(day, prev) {
    if (!day) return "";
    const live = !!day.today;
    // aujourd'hui : écart avec hier à la même heure ; jour passé : écart avec la veille
    const ref = live ? this._yesterdaySameTime : prev?.total;
    const evo = day.total !== null && ref > 0 ? ((day.total - ref) / ref) * 100 : null;
    const when = day.date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    return `<section class="hero">
      <div>
        ${this._navBar({ label: cap(day.date.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" })), title: cap(when),
          live, unit: "Jour", noPrev: this._selected >= (this._all?.length || 1) - 1, noNext: live, today: !live })}
        <div class="hero-v">${fmt(day.total, 2)}<span>kWh</span></div>
        ${evo !== null ? `<div class="evo ${evo > 0 ? "up" : "down"}">${evo > 0 ? "+" : ""}${fmt(evo, 1)} % ${live ? "par rapport à hier à la même heure" : "par rapport à la veille"}</div>` : ""}
        ${prev && prev.total !== null ? `<div class="hero-p">${live ? "Hier" : "Veille"} : ${fmt(prev.total, 2)} kWh${prev.cost !== null && prev.cost !== undefined ? ` · ${euro(prev.cost)}` : ""}</div>` : ""}
      </div>
      <div class="hero-r">
        ${!this._config.show_cost ? "" : day.cost !== null
          ? `<div class="cost">${euro(day.cost)}</div><div class="cost-l">${live ? "coût depuis minuit" : "coût de la journée"}${day.sub ? `, dont abonnement ${euro(day.sub)}` : ""}</div>`
          : `<div class="cost none">—</div><div class="cost-l">prix introuvables (tableau Énergie ou carte)</div>`}
        ${live ? this._livePower() + this._tariff() : day.mp !== null ? `<div class="hero-p">Pic ${fmt(day.mp, 2)} kVA${day.mpOver ? " · dépassement" : ""}</div>` : ""}
      </div>
      ${this._splitBar(day)}
      ${this._config.show_hc_ratio !== false ? this._hcRatio(day) : ""}
    </section>`;
  }

  /* ------------------------------------------------ période choisie (sélecteur de dates, comme la carte Énergie) */

  /** Raccourcis du sélecteur. unit : la flèche passe à la semaine, au mois ou à l'année d'avant / d'après ;
   *  sans unit, à la période de même durée. */
  _spanPresets() {
    const t = ZL.dayOf(new Date()), y = t.getFullYear(), m = t.getMonth();
    const add = (n) => new Date(y, m, t.getDate() + n);
    const dow = (t.getDay() + 6) % 7;
    return [
      { k: "today", label: "Aujourd'hui" },
      { k: "yesterday", label: "Hier" },
      { k: "week", label: "Cette semaine", from: add(-dow), to: add(6 - dow), unit: "week" },
      { k: "month", label: "Ce mois-ci", from: new Date(y, m, 1), to: new Date(y, m + 1, 0), unit: "month" },
      { k: "lastmonth", label: "Mois dernier", from: new Date(y, m - 1, 1), to: new Date(y, m, 0), unit: "month" },
      { k: "year", label: "Cette année", from: new Date(y, 0, 1), to: new Date(y, 11, 31), unit: "year" },
      { k: "lastyear", label: "L'an dernier", from: new Date(y - 1, 0, 1), to: new Date(y - 1, 11, 31), unit: "year" },
      { k: "7", label: "7 derniers jours", from: add(-6), to: t },
      { k: "30", label: "30 derniers jours", from: add(-29), to: t },
      { k: "365", label: "365 derniers jours", from: add(-364), to: t },
    ];
  }

  _picker() {
    const all = this._all || [];
    const oldest = all.length ? all[all.length - 1].date : ZL.dayOf(new Date());
    const s = this._span, d = all[this._selected]?.date || ZL.dayOf(new Date());
    const from = s ? s.from : d, to = s ? s.to : d;
    const today = ZL.key(ZL.dayOf(new Date())), min = ZL.key(oldest);
    const on = (p) => (s ? s.k === p.k : (p.k === "today" && this._selected === 0) || (p.k === "yesterday" && all[this._selected]?.date?.getTime() === ZL.dayOf(new Date()).getTime() - ZL.DAY));
    return `<div class="zl-pick" role="dialog" aria-label="Choisir un jour ou une période">
      <div class="zl-pick-p">${this._spanPresets().map((p) => `<button type="button" data-span="${p.k}" class="${on(p) ? "on" : ""}">${esc(p.label)}</button>`).join("")}</div>
      <div class="zl-pick-c">
        <label>Du <input type="date" name="from" min="${min}" max="${today}" value="${ZL.key(from)}"></label>
        <label>au <input type="date" name="to" min="${min}" max="${today}" value="${ZL.key(to > ZL.dayOf(new Date()) ? ZL.dayOf(new Date()) : to)}"></label>
        <button type="button" class="zl-btn zl-ok" data-span="custom">Afficher</button>
        <button type="button" class="zl-btn" data-pick>Fermer</button>
      </div>
      <div class="zl-pick-n">Données disponibles depuis le ${oldest.getDate() === 1 ? "1er " : `${oldest.getDate()} `}${esc(oldest.toLocaleDateString("fr-FR", { month: "long", year: "numeric" }))}.</div>
    </div>`;
  }

  /** Choix fait dans le sélecteur : un jour (retour au jour par jour) ou une période. */
  _setSpan(k) {
    const all = this._all || [];
    const today = ZL.dayOf(new Date());
    const dayIdx = (t) => all.findIndex((d) => d.date && d.date.getTime() === t.getTime());
    let span = null, idx = null;
    if (k === "today") idx = 0;
    else if (k === "yesterday") idx = dayIdx(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1));
    else if (k === "custom") {
      const read = (n) => {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(this.shadowRoot.querySelector(`.zl-pick input[name="${n}"]`)?.value || "");
        return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
      };
      let a = read("from"), b = read("to");
      if (!a || !b) return;
      if (a > b) [a, b] = [b, a];
      if (a.getTime() === b.getTime()) idx = dayIdx(a);
      else span = { k, from: a, to: b, unit: null };
      if (idx === -1) return;
    } else {
      const p = this._spanPresets().find((x) => x.k === k);
      if (!p) return;
      span = { k, from: p.from, to: p.to, unit: p.unit || null };
    }
    if (idx === -1) idx = 0;
    this._pickOpen = false;
    this._span = span;
    if (!span) this._selected = idx;
    this._render(true);
    if (!span) this._loadHours();
  }

  /** Période voisine : semaine, mois ou année d'avant / d'après, sinon même nombre de jours. */
  _spanShift(s, dir) {
    if (s.unit === "month") {
      const f = new Date(s.from.getFullYear(), s.from.getMonth() + dir, 1);
      return { ...s, k: null, from: f, to: new Date(f.getFullYear(), f.getMonth() + 1, 0) };
    }
    if (s.unit === "year") {
      const y = s.from.getFullYear() + dir;
      return { ...s, k: null, from: new Date(y, 0, 1), to: new Date(y, 11, 31) };
    }
    const n = Math.round((s.to - s.from) / ZL.DAY) + 1;
    const at = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + dir * n);
    return { ...s, k: null, from: at(s.from), to: at(s.to) };
  }

  /** Somme des jours d'une période : consommation, HC, HP, index, coût (connu seulement si chaque jour l'est). */
  _spanSum(from, to) {
    const a = from.getTime(), b = to.getTime();
    const days = (this._all || []).filter((d) => d.date && d.date.getTime() >= a && d.date.getTime() <= b);
    const sum = (k) => (days.some((d) => d[k] !== null && d[k] !== undefined) ? days.reduce((t, d) => t + (d[k] || 0), 0) : null);
    const parts = {}, partCosts = {};
    for (const d of days) for (const [k, v] of Object.entries(d.parts || {})) parts[k] = (parts[k] || 0) + v;
    for (const k of Object.keys(parts)) {
      const used = days.filter((d) => d.parts?.[k]);
      if (used.every((d) => d.partCosts?.[k] !== null && d.partCosts?.[k] !== undefined)) partCosts[k] = used.reduce((t, d) => t + d.partCosts[k], 0);
    }
    const costKnown = days.length > 0 && days.every((d) => (d.cost !== null && d.cost !== undefined) || !d.total);
    return { date: from, from, to, days, total: sum("total"), hc: sum("hc"), hp: sum("hp"), parts, partCosts, sub: sum("sub"),
      cost: costKnown ? days.reduce((t, d) => t + (d.cost || 0), 0) : null, tempo: null, span: true };
  }

  _spanLabel(s) {
    if (s.unit === "month") return cap(s.from.toLocaleDateString("fr-FR", { month: "long", year: "numeric" }));
    if (s.unit === "year") return `Année ${s.from.getFullYear()}`;
    const o = { day: "numeric", month: "short" };
    const sameY = s.from.getFullYear() === s.to.getFullYear();
    return `${s.unit === "week" ? "Semaine du" : "Du"} ${s.from.toLocaleDateString("fr-FR", sameY ? o : { ...o, year: "numeric" })} au ${s.to.toLocaleDateString("fr-FR", { ...o, year: "numeric" })}`;
  }

  /** Haut de la carte pour une période : total, coût, comparaison avec la période précédente de même durée. */
  _spanHero(p) {
    const s = this._span;
    const today = ZL.dayOf(new Date());
    const live = s.from <= today && s.to >= today;
    // période précédente : même durée écoulée (une période en cours se compare à son début équivalent)
    const prevS = this._spanShift(s, -1);
    const elapsed = Math.round((Math.min(s.to, today) - s.from) / ZL.DAY);
    const prevTo = new Date(prevS.from.getFullYear(), prevS.from.getMonth(), prevS.from.getDate() + elapsed);
    const prev = this._spanSum(prevS.from, prevTo < prevS.to ? prevTo : prevS.to);
    const evo = p.total !== null && prev.total > 0 && prev.days.length ? ((p.total - prev.total) / prev.total) * 100 : null;
    const all = this._all || [];
    const oldest = all.length ? all[all.length - 1].date : today;
    const n = p.days.length;
    const label = this._spanLabel(s);
    const pct = p.hc !== null && p.hp !== null && p.hc + p.hp > 0 ? (p.hc / (p.hc + p.hp)) * 100 : null;
    return `<section class="hero zl-span">
      <div>
        ${this._navBar({ label, title: `${label} (${n} jour${n > 1 ? "s" : ""} relevé${n > 1 ? "s" : ""})`, live,
          unit: s.unit === "month" ? "Mois" : s.unit === "year" ? "Année" : s.unit === "week" ? "Semaine" : "Période",
          noPrev: s.from <= oldest, noNext: s.to >= today, today: true })}
        <div class="hero-v">${fmt(p.total, p.total !== null && p.total >= 1000 ? 0 : 2)}<span>kWh</span></div>
        ${evo !== null ? `<div class="evo ${evo > 0 ? "up" : "down"}">${evo > 0 ? "+" : ""}${fmt(evo, 1)} % par rapport à la période précédente${live ? " (même durée)" : ""}</div>` : ""}
        ${n ? `<div class="hero-p">${n} jour${n > 1 ? "s" : ""} · moyenne ${fmt((p.total || 0) / n, 2)} kWh par jour</div>` : `<div class="hero-p">Aucune donnée sur cette période</div>`}
        ${prev.days.length && prev.total !== null ? `<div class="hero-p">Période précédente : ${fmt(prev.total, 2)} kWh${prev.cost !== null ? ` · ${euro(prev.cost)}` : ""}</div>` : ""}
      </div>
      <div class="hero-r">
        ${!this._config.show_cost ? "" : p.cost !== null
          ? `<div class="cost">${euro(p.cost)}</div><div class="cost-l">coût de la période${p.sub ? `, dont abonnement ${euro(p.sub)}` : ""}</div>`
          : `<div class="cost none">—</div><div class="cost-l">${n ? "prix introuvables pour certains jours" : "aucun jour relevé"}</div>`}
      </div>
      ${this._splitBar(p)}
      ${this._config.show_hc_ratio !== false && pct !== null && !this._base ? `<div class="zl-ratio"><span class="zl-ratio-t">Part HC</span><span title="Heures creuses / (heures creuses + heures pleines) sur ${n} jour${n > 1 ? "s" : ""}"><small>Sur la période</small><b>${fmt(pct, 1)} %</b></span></div>` : ""}
    </section>`;
  }

  /** Graphique de la période : une barre par jour (jusqu'à 62 jours, clic = ce jour), sinon une par mois (clic = ce mois). */
  _spanChart(p) {
    if (!p.days.length) return "";
    if (p.days.length <= 62) {
      return this._chart(p.days, { key: "p", head: "Jour par jour", index: (d) => (this._all || []).indexOf(d) });
    }
    const byMonth = new Map();
    for (const d of p.days) {
      const k = `${d.date.getFullYear()}-${d.date.getMonth()}`;
      if (!byMonth.has(k)) byMonth.set(k, []);
      byMonth.get(k).push(d);
    }
    const months = [...byMonth.values()].map((ds) => {
      const f = ds[0].date;
      const m = this._spanSum(new Date(f.getFullYear(), f.getMonth(), 1), new Date(f.getFullYear(), f.getMonth() + 1, 0));
      m.date = new Date(f.getFullYear(), f.getMonth(), 1);
      return m;
    });
    return this._chart(months, { key: "p", head: "Mois par mois", months: true });
  }

  /** Part des heures creuses du jour affiché et du mois de ce jour (du 1er à ce jour inclus) :
   *  HC / (HC + HP), pour vérifier qu'un contrat HC/HP reste intéressant. */
  _hcRatio(day) {
    if (this._base || !day?.date) return "";
    const pct = (hc, hp) => (hc + hp > 0 ? (hc / (hc + hp)) * 100 : null);
    const dayPct = day.hc !== null && day.hp !== null ? pct(day.hc, day.hp) : null;
    const y = day.date.getFullYear(), m = day.date.getMonth();
    const month = (this._all || []).filter((d) => d.date && d.date.getFullYear() === y && d.date.getMonth() === m
      && d.date <= day.date && d.hc !== null && d.hp !== null);
    const monthPct = month.length ? pct(month.reduce((t, d) => t + d.hc, 0), month.reduce((t, d) => t + d.hp, 0)) : null;
    if (dayPct === null && monthPct === null) return "";
    const name = day.date.toLocaleDateString("fr-FR", { month: "long" });
    const last = new Date(y, m + 1, 0).getDate();
    // mois du jour affiché : « en cours » aujourd'hui, « du 1er au 12 » pour un jour passé, rien si le mois est complet
    const monthL = day.today ? `${name} en cours` : day.date.getDate() === last ? name : `${name}, du 1er au ${day.date.getDate()}`;
    const item = (label, v, title) => `<span title="${esc(title)}"><small>${esc(label)}</small><b>${fmt(v, 1)} %</b></span>`;
    return `<div class="zl-ratio">
      <span class="zl-ratio-t">Part HC</span>
      ${dayPct !== null ? item(day.today ? "Aujourd'hui" : "Ce jour", dayPct, "Heures creuses / (heures creuses + heures pleines) sur la journée") : ""}
      ${monthPct !== null ? item(cap(monthL), monthPct, `Heures creuses / (heures creuses + heures pleines) sur ${month.length} jour${month.length > 1 ? "s" : ""}`) : ""}
    </div>`;
  }

  /** Message du fournisseur ou du distributeur (MSG1, MSG2 du compteur), en fenêtre sur la carte.
   *  « PAS DE MESSAGE » et les valeurs vides sont ignorés ; message_test affiche un exemple (essai depuis l'éditeur). */
  _message() {
    const c = this._config;
    if (c.show_messages === false && !c.message_test) return "";
    const clean = (id) => {
      const v = String(this._state(id)?.state ?? "").trim();
      return !v || /^(unknown|unavailable|none|pas de message)$/i.test(v) ? "" : v;
    };
    const lines = c.message_test
      ? ["Message d'essai de la carte ZLinky", "Ex. : POINTE MOBILE DEMAIN"]
      : [clean(c.message_entity), clean(c.message2_entity)].filter(Boolean);
    this._msgText = lines.join(" · ");
    if (!lines.length) return "";
    if (this._msgClosed === undefined) {
      try { this._msgClosed = localStorage.getItem("zlinky-card:message-ferme") || ""; } catch (e) { this._msgClosed = ""; }
    }
    if (this._msgClosed === this._msgText) return "";
    return `<div class="zl-msg" role="alertdialog" aria-label="Message du compteur">
      <div class="zl-msg-box">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm-7 12h-2v-2h2v2zm0-4h-2V6h2v4z"/></svg>
        <div class="zl-msg-t">
          <strong>${c.message_test ? "Essai : message du compteur" : "Message du compteur"}</strong>
          ${lines.map((l) => `<span>${esc(l)}</span>`).join("")}
          <small>Envoyé par le fournisseur ou le distributeur et affiché sur le Linky.</small>
        </div>
        <button class="zl-msg-x" data-msg-close title="Fermer" aria-label="Fermer le message">×</button>
      </div>
    </div>`;
  }

  /** Détail du jour, comme le tableau Énergie : une ligne par index (énergie et coût), l'abonnement, puis le total. */
  _details(day, prices) {
    if (!day || !this._stats) return "";
    const rows = [];
    for (const part of this._stats.parts) {
      const v = day.parts?.[part.key] || 0;
      // en Tempo, seuls les index qui ont tourné ce jour-là ; en HC/HP et Base, toujours
      if (!v && part.color) continue;
      const cost = prices ? this._partDayCost(day, part, prices) : null;
      const name = part.kind === "base" ? "Base" : `${part.kind === "hc" ? "Heures creuses" : "Heures pleines"}${part.color ? ` · ${TEMPO[part.color].label}` : ""}`;
      rows.push(`<tr><td><i class="zl-sw k-${part.kind}${part.color ? ` tb-${part.color}` : ""}"></i>${esc(name)}</td>
        <td>${fmt(v, 2)} kWh</td><td>${cost !== null ? euro(cost) : "—"}</td></tr>`);
    }
    if (day.sub) rows.push(`<tr><td><i class="zl-sw zl-sub"></i>Abonnement${day.today ? " (au prorata de l'heure)" : ""}</td><td>—</td><td>${euro(day.sub)}</td></tr>`);
    if (!rows.length) return "";
    return `<section class="zl-det">
      <table>
        <thead><tr><th>Source</th><th>Énergie</th><th>Coût</th></tr></thead>
        <tbody>${rows.join("")}</tbody>
        <tfoot><tr><td>Total</td><td>${fmt(day.total, 2)} kWh</td><td>${day.cost !== null && day.cost !== undefined ? euro(day.cost) : "—"}</td></tr></tfoot>
      </table>
    </section>`;
  }

  /** Consommation heure par heure du jour affiché : hier et aujourd'hui sont déjà lus, les autres jours à la demande. */
  async _loadHours() {
    const d = this._all?.[this._selected];
    if (!d || !this._hass || !this._stats) return;
    const key = ZL.key(d.date);
    this._hours = this._hours || {};
    if (this._hours[key] || d.today || d.date.getTime() === ZL.dayOf(new Date()).getTime() - ZL.DAY) return;
    this._hours[key] = "loading";
    try {
      this._hours[key] = await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: d.date.toISOString(),
        end_time: new Date(d.date.getTime() + ZL.DAY).toISOString(),
        statistic_ids: this._stats.parts.map((p) => p.id),
        period: "hour",
        types: ["change", "state"],
        units: { energy: "kWh" },
      });
    } catch (e) {
      delete this._hours[key];
    }
    this._render(true);
  }

  /** Chaque nouvelle valeur du capteur de puissance (show_power_curve) : la courbe d'aujourd'hui avance en direct
   *  entre deux lectures de l'historique. */
  _pushLive() {
    const pw = this._config?.show_power_curve && this._config.power_entity;
    const st = pw && this._state(pw);
    if (!st) return;
    const t = Date.parse(st.last_updated), v = ZL.kva(st.state, st.attributes?.unit_of_measurement);
    if (!Number.isFinite(t) || v === null || t === this._liveT) return;
    this._liveT = t;
    this._live = this._live || [];
    this._live.push({ t, v });
    if (this._live.length > 3000) this._live.splice(0, 1000);
  }

  /** Courbe de puissance du jour affiché : historique du capteur, sinon ses statistiques (moyenne par 5 minutes,
   *  puis par heure) pour un jour plus ancien que l'historique gardé. Aujourd'hui : relue toutes les 5 minutes. */
  async _loadCurve(day) {
    const pw = this._config.power_entity;
    if (!day || !pw || !this._hass) return;
    const key = `${pw}|${ZL.key(day.date)}`;
    this._curves = this._curves || {};
    const old = this._curves[key];
    if (old === "loading" || (old && (!day.today || Date.now() - old.at < ZL_RELOAD))) return;
    this._curves[key] = "loading";
    const start = day.date.toISOString(), end = new Date(Math.min(Date.now(), day.date.getTime() + ZL.DAY)).toISOString();
    const unit = this._state(pw)?.attributes?.unit_of_measurement;
    let pts = [];
    try {
      const res = await this._hass.callWS({ type: "history/history_during_period", start_time: start, end_time: end,
        entity_ids: [pw], minimal_response: true, no_attributes: true, significant_changes_only: false });
      pts = (res?.[pw] || []).map((x) => ({ t: (x.lu ?? x.lc) * 1000, v: ZL.kva(x.s, unit) }));
      for (const period of ["5minute", "hour"]) {
        if (pts.some((x) => x.v !== null)) break;
        const st = await this._hass.callWS({ type: "recorder/statistics_during_period", start_time: start, end_time: end,
          statistic_ids: [pw], period, types: ["mean"] });
        pts = (st?.[pw] || []).map((r) => ({ t: ZL.start(r).getTime(), v: ZL.kva(r.mean, unit) }));
      }
    } catch (e) {
      pts = old?.pts || [];
    }
    this._curves[key] = { pts: pts.filter((x) => Number.isFinite(x.t) && x.v !== null), at: Date.now() };
    this._render(true);
  }

  /** Points de la courbe du jour (lus, puis valeurs reçues en direct pour aujourd'hui), et par heure :
   *  puissance moyenne (pondérée par la durée) et pic. null tant que rien n'est lu. */
  _curveOf(day) {
    const c = this._config;
    if (!c.show_power_curve || !c.power_entity || !this._state(c.power_entity)) return null;
    const got = this._curves?.[`${c.power_entity}|${ZL.key(day.date)}`];
    if (!got || (got !== "loading" && day.today && Date.now() - got.at >= ZL_RELOAD)) this._loadCurve(day);
    if (!got || got === "loading") return null;
    const start = day.date.getTime(), now = Date.now(), end = Math.min(now, start + ZL.DAY);
    let pts = got.pts.slice();
    if (day.today) {
      const last = pts.length ? pts[pts.length - 1].t : 0;
      pts.push(...(this._live || []).filter((x) => x.t > last));
      const st = this._state(c.power_entity);
      const v = ZL.kva(st?.state, st?.attributes?.unit_of_measurement);
      if (v !== null) pts.push({ t: now, v });
    }
    pts = pts.map((x) => ({ t: Math.max(start, Math.min(end, x.t)), v: x.v })).sort((a, b) => a.t - b.t);
    if (!pts.length) return null;
    const hours = Array.from({ length: 24 }, () => ({ sum: 0, dur: 0, max: null, maxT: 0 }));
    pts.forEach((x, i) => {
      // valeur tenue jusqu'au point suivant (ou maintenant, ou la fin du jour)
      let a = x.t;
      const b = i + 1 < pts.length ? pts[i + 1].t : end;
      const k0 = Math.floor((a - start) / 3600000);
      if (hours[k0] && (hours[k0].max === null || x.v > hours[k0].max)) { hours[k0].max = x.v; hours[k0].maxT = x.t; }
      while (a < b) {
        const k = Math.floor((a - start) / 3600000), hEnd = Math.min(b, start + (k + 1) * 3600000);
        if (!hours[k]) break;
        hours[k].sum += x.v * (hEnd - a);
        hours[k].dur += hEnd - a;
        if (hours[k].max === null || x.v > hours[k].max) { hours[k].max = x.v; hours[k].maxT = a; }
        a = hEnd;
      }
    });
    const peak = pts.reduce((m, x) => (x.v > m.v ? x : m), pts[0]);
    // ligne affichée : moyenne de chaque tranche de 10 minutes (les pics d'une minute ne la hachent plus),
    // puis, aujourd'hui, la puissance de cet instant au bout de la ligne
    const B = 600000, smooth = [];
    let k = 0;
    for (let a = start + Math.floor((pts[0].t - start) / B) * B; a < end; a += B) {
      const b = Math.min(end, a + B);
      let sum = 0, dur = 0;
      while (k + 1 < pts.length && pts[k + 1].t <= a) k++;
      for (let j = k; j < pts.length && pts[j].t < b; j++) {
        const s0 = Math.max(a, pts[j].t), s1 = Math.min(b, j + 1 < pts.length ? pts[j + 1].t : end);
        if (s1 > s0) { sum += pts[j].v * (s1 - s0); dur += s1 - s0; }
      }
      if (dur) smooth.push({ t: (a + b) / 2, v: sum / dur });
    }
    if (day.today && pts[pts.length - 1].t === now) smooth.push(pts[pts.length - 1]);
    return { pts: smooth, hours, peak, live: !!day.today && smooth[smooth.length - 1]?.t === now, start };
  }

  _hoursChart(day) {
    if (!day || !this._stats) return "";
    const start = day.date.getTime();
    const recent = day.today || start === ZL.dayOf(new Date()).getTime() - ZL.DAY;
    const src = recent ? this._stats.hourly : this._hours?.[ZL.key(day.date)];
    if (!src || src === "loading") return `<section class="zl-hours"><div class="chart-h"><span>Heure par heure</span></div><div class="zl-wait">Lecture…</div></section>`;
    const hours = Array.from({ length: 24 }, () => ({ hc: 0, hp: 0, base: 0, color: null, top: 0 }));
    for (const part of this._stats.parts) {
      for (const row of ZL.clean(src[part.id], 1)) {
        const t = ZL.start(row).getTime();
        if (t < start || t >= start + ZL.DAY || !Number.isFinite(row.change)) continue;
        const h = hours[Math.floor((t - start) / 3600000)];
        if (!h) continue;
        h[part.kind] += row.change;
        if (part.color && row.change > h.top) { h.top = row.change; h.color = part.color; }
      }
    }
    // heure en cours (aujourd'hui) : écart de chaque index depuis la dernière heure enregistrée, comme le total du jour
    const hNow = day.today ? hours[Math.floor((Date.now() - start) / 3600000)] : null;
    if (hNow) {
      for (const { part, delta } of this._hourNow || []) {
        hNow[part.kind] += delta;
        if (part.color && delta > hNow.top) { hNow.top = delta; hNow.color = part.color; }
      }
    }
    // ligne de puissance sur la même échelle que les barres : 1 kVA tenu une heure ≈ 1 kWh,
    // elle suit donc le haut des barres
    const curve = this._curveOf(day);
    const cMax = curve && curve.pts.length ? Math.max(...curve.pts.map((p) => p.v)) : 0;
    const scale = chartScale(Math.max(cMax, ...hours.map((h) => h.hc + h.hp + h.base)), this._config.show_scale !== false, 0.05);
    const max = scale.top;
    const H = 100, slot = 100 / 24, w = slot * 0.7;
    const hhmm = (t) => { const d = new Date(t); return `${d.getHours()} h ${String(d.getMinutes()).padStart(2, "0")}`; };
    const tips = [];
    const bars = hours.map((h, k) => {
      const x = k * slot + (slot - w) / 2;
      const tb = h.color && TEMPO[h.color] ? ` tb-${h.color}` : "";
      const hHc = (h.hc / max) * H, hHp = (h.hp / max) * H, hB = (h.base / max) * H;
      const sum = h.hc + h.hp + h.base;
      const cl = h.color && TEMPO[h.color] ? ` ${TEMPO[h.color].label.toLowerCase()}` : "";
      tips.push({
        title: `${k} h - ${k + 1} h`,
        lines: h.base ? [] : [
          ...(h.hc ? [{ cls: `k-hc${tb}`, label: `Heures creuses${cl}`, v: h.hc }] : []),
          ...(h.hp ? [{ cls: `k-hp${tb}`, label: `Heures pleines${cl}`, v: h.hp }] : []),
        ],
        total: sum, cost: "", top: 100 - (sum / max) * 100,
        extra: curve && curve.hours[k].dur ? [
          { label: "Puissance moyenne", txt: `${fmt(curve.hours[k].sum / curve.hours[k].dur, 2)} kVA` },
          { label: `Pic à ${hhmm(curve.hours[k].maxT)}`, txt: `${fmt(curve.hours[k].max, 2)} kVA` },
        ] : [],
      });
      return `<g>${hB ? `<rect class="base" x="${x}" y="${H - hB}" width="${w}" height="${hB}"/>` : ""}
        ${hHc ? `<rect class="hc${tb}" x="${x}" y="${H - hHc}" width="${w}" height="${hHc}"/>` : ""}
        ${hHp ? `<rect class="hp${tb}" x="${x}" y="${H - hHc - hHp}" width="${w}" height="${hHp}"/>` : ""}
        <rect class="hit-h" data-tip="h:${k}" x="${k * slot}" y="0" width="${slot}" height="${H}"/></g>`;
    }).join("");
    this._tips = { ...(this._tips || {}), h: tips };
    const top = hours.reduce((m, h, k) => (h.hc + h.hp + h.base > m.v ? { v: h.hc + h.hp + h.base, k } : m), { v: 0, k: 0 });
    const byIndex = this._config.chart_split !== false && this._stats.parts.some((p) => p.color);
    // ligne de puissance par-dessus les barres, de 0 h à maintenant : lissée et arrondie, sur l'échelle des barres
    // (la valeur est dans le titre et la bulle de chaque heure), point qui bat au bout
    let pc = "", pDot = "", pLeg = "";
    if (curve && curve.pts.length) {
      const pTop = max;
      const xy = (p) => [((p.t - curve.start) / ZL.DAY) * 100, H - Math.min(1, p.v / pTop) * H];
      const P = curve.pts.map(xy);
      // courbe passant par chaque point (Catmull-Rom convertie en Bézier)
      let d = `M${P[0][0].toFixed(3)},${P[0][1].toFixed(3)}`;
      for (let i = 0; i + 1 < P.length; i++) {
        const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
        const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        d += ` C${c1.map((v) => Math.max(0, Math.min(H, v)).toFixed(3)).join(",")} ${c2.map((v) => Math.max(0, Math.min(H, v)).toFixed(3)).join(",")} ${p2[0].toFixed(3)},${p2[1].toFixed(3)}`;
      }
      pc = `<path class="pcurve" vector-effect="non-scaling-stroke" d="${d}"/>`;
      const last = curve.pts[curve.pts.length - 1];
      if (curve.live) { const [x, y] = xy(last); pDot = `<i class="pdot" style="left:${x}%;top:${y}%"></i>`; }
      pLeg = `<span class="zl-pl"><i></i>Puissance ${curve.live ? `<b>${fmt(last.v, 2)} kVA</b>` : `· pic ${fmt(curve.peak.v, 2)} kVA à ${hhmm(curve.peak.t)}`}</span>`;
    }
    return `<section class="chart zl-hours${scale.gutter ? " scaled" : ""}${byIndex ? " by-index" : ""}${curve ? " with-pw" : ""}">
      <div class="chart-h"><span>Heure par heure${scale.gutter ? " · kWh" : ""}${top.v ? ` · maximum ${fmt(top.v, 2)} kWh de ${top.k} h à ${top.k + 1} h` : ""}</span>${pLeg}</div>
      <div class="plot" data-chart="h" data-n="24">${scale.gutter}<svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" role="img" aria-label="Consommation heure par heure">${scale.grid}${bars}${pc}</svg>${pDot}<div class="tip" hidden></div></div>
      <div class="zl-hl"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>24 h</span></div>
    </section>`;
  }

  /** Ancienneté de la dernière mesure changée du ZLinky (puissance, courant, tension, index). */
  _freshness() {
    const c = this._config;
    const at = Math.max(0, ...[c.power_entity, c.current_entity, c.voltage_entity, ...this._parts().map((p) => p.id)]
      .map((id) => Date.parse(this._state(id)?.last_updated || "") || 0));
    if (!at) return null;
    const mins = Math.max(0, Math.floor((Date.now() - at) / 60000));
    const ago = mins < 1 ? "à l'instant" : mins < 60 ? `il y a ${mins} min` : mins < 1440 ? `il y a ${Math.floor(mins / 60)} h` : `il y a ${Math.floor(mins / 1440)} j`;
    return { on: mins < Math.max(1, Number(c.live_minutes) || ZL_DEFAULTS.live_minutes), ago };
  }

  /** En-tête : sous-titre, et pastille d'état à droite. En Tempo, la place est prise par les couleurs des jours :
   *  l'état passe dans le sous-titre. */
  _header() {
    const c = this._config;
    const fresh = c.show_status !== false ? this._freshness() : null;
    const label = fresh?.on ? "En direct" : "Sans nouvelles";
    const bits = c.show_subtitle !== false ? [esc(c.subtitle || "Compteur Linky")] : [];
    if (fresh && c.show_tempo !== false) bits.push(`${label} · ${fresh.ago}`);
    const right = fresh ? `<div class="pill zl-status ${fresh.on ? "on" : "old"}" title="Dernière mesure du ZLinky ${esc(fresh.ago)}">
      <span class="dot"></span><span class="pill-l">${label}</span><span class="pill-v">${fresh.ago}</span></div>` : "";
    return super._header(null, bits.join(" · "), right);
  }

  /** Compteur en direct, comme l'ancien tableau de bord : puissance, courant, tension, pic du jour, tarif en cours
   *  et son prix, index (un par couleur et HC/HP en Tempo), total et part des heures creuses, qualité du lien. */
  _meter(prices) {
    const c = this._config;
    const num = (id) => { const v = Number(this._state(id)?.state); return Number.isFinite(v) ? v : null; };
    const unit = (id, d) => this._state(id)?.attributes?.unit_of_measurement || d;
    // entity : capteur dont un clic ouvre la fiche (historique) ; aucune pour les valeurs calculées par la carte
    const chip = (label, value, cls = "", title = "", entity = "") => {
      const more = entity && this._state(entity) ? ` data-entity="${esc(entity)}" role="button" tabindex="0"` : "";
      return `<div class="zl-chip ${cls}${more ? " zl-more" : ""}"${title ? ` title="${esc(title)}"` : ""}${more}><span>${esc(label)}</span><b>${value}</b></div>`;
    };
    const live = [];
    const pw = this._state(c.power_entity);
    // triphasé : une valeur par phase, « 1 · 2 · 3 » (la puissance totale reste dans sa case)
    const ph = c._phases || {};
    const three = (ids, u) => `${ids.map((id) => fmt(num(id), 0)).join(" · ")} ${esc(unit(ids[0], u))}`;
    const tip = "Phases 1 · 2 · 3";
    if (pw && c.show_power_now !== false) live.push(chip("Puissance", `${fmt(num(c.power_entity), 0)} ${esc(unit(c.power_entity, "VA"))}`, "", ph.power ? "Puissance totale des trois phases" : "", c.power_entity));
    if (ph.power && c.show_power_now !== false && c.show_phases !== false) live.push(chip("Puissance par phase", three(ph.power, "VA"), "", tip, ph.power[0]));
    if (c.show_current !== false && this._state(c.current_entity)) {
      live.push(ph.current ? chip("Courant par phase", three(ph.current, "A"), "", tip, ph.current[0]) : chip("Courant", `${fmt(num(c.current_entity), 0)} ${esc(unit(c.current_entity, "A"))}`, "", "", c.current_entity));
    }
    if (c.show_voltage !== false && this._state(c.voltage_entity)) {
      live.push(ph.voltage ? chip("Tension par phase", three(ph.voltage, "V"), "", tip, ph.voltage[0]) : chip("Tension", `${fmt(num(c.voltage_entity), 0)} ${esc(unit(c.voltage_entity, "V"))}`, "", "", c.voltage_entity));
    }
    if (c.show_max_power !== false && this._state(c.max_power_entity)) {
      live.push(ph.max ? chip("Pic du jour par phase", three(ph.max, "VA"), "", tip, ph.max[0]) : chip("Pic du jour", `${fmt(num(c.max_power_entity), 0)} ${esc(unit(c.max_power_entity, "VA"))}`, "", "", c.max_power_entity));
    }
    // puissance active moyenne de la demi-heure (CCASN) et de la précédente (CCASN-1), chacune avec son interrupteur
    if (c.show_ccasn !== false && this._state(c.ccasn_entity)) {
      live.push(chip("Puissance (30 min)", `${fmt(num(c.ccasn_entity), 0)} ${esc(unit(c.ccasn_entity, "W"))}`, "", "Puissance active moyenne de la demi-heure en cours (CCASN)", c.ccasn_entity));
    }
    if (c.show_ccasn_prev !== false && this._state(c.ccasn_prev_entity)) {
      live.push(chip("30 min précédentes", `${fmt(num(c.ccasn_prev_entity), 0)} ${esc(unit(c.ccasn_prev_entity, "W"))}`, "", "Puissance active moyenne de la demi-heure précédente (CCASN-1)", c.ccasn_prev_entity));
    }
    // tarif en cours et son prix (index de la période en cours)
    const period = this._period();
    const pPrice = period && period.part && prices ? prices[period.part.key] ?? this._livePrice : null;
    const tariffTxt = period ? `${esc(period.label)}${pPrice !== null && pPrice !== undefined ? ` · ${fmt(pPrice, 4)} €` : ""}` : "";
    // prix du kWh par index ; en Tempo, seulement ceux de la couleur en cours
    const color = period?.part?.color || zlColor(this._state(c.tempo_today)?.state);
    const cost = (c.show_price !== false && prices ? this._stats.parts : [])
      .filter((p) => (!p.color || p.color === color) && prices[p.key] !== null && prices[p.key] !== undefined)
      .map((p) => ({ p, html: chip(p.kind === "base" ? "Prix" : `Prix ${p.kind.toUpperCase()}${p.color ? ` ${TEMPO[p.color].label.toLowerCase()}` : ""}`,
        `${fmt(prices[p.key], 4)} €/kWh`, p.kind === "base" ? "" : `k-${p.kind}${p.color ? ` tb-${p.color}` : ""}`, "", this._priceEntity?.[p.key]) }));
    // le prix de la période n'est pas répété dans la case « Tarif » quand sa propre case est affichée
    const tariffChip = period && cost.some((x) => x.p.key === period.part?.key) ? esc(period.label) : tariffTxt;
    if (period && c.show_tariff !== false) live.push(chip("Tarif", tariffChip, period.kind ? `k-${period.kind}` : "", period.note, c.tariff_entity));
    live.push(...cost.map((x) => x.html));
    // index en kWh
    const idx = this._stats.parts.map((p) => ({ p, v: ZL.kwh(this._state(p.id)) })).filter((x) => x.v !== null);
    const name = (p) => (p.kind === "base" ? "Index" : `Index ${p.kind.toUpperCase()}${p.color ? ` ${TEMPO[p.color].label.toLowerCase()}` : ""}`);
    const index = idx.map(({ p, v }) => chip(name(p), `${fmt(v, 0)} kWh`, `k-${p.kind}${p.color ? ` tb-${p.color}` : ""}`, "", p.id));
    const total = idx.reduce((t, x) => t + x.v, 0);
    const hc = idx.filter((x) => x.p.kind === "hc").reduce((t, x) => t + x.v, 0);
    if (idx.length > 1 && c.show_index_total !== false) index.push(chip("Total", `${fmt(total, 0)} kWh`));
    if (c.show_index_hc !== false && idx.some((x) => x.p.kind === "hc") && total > 0) index.push(chip("Part HC (index)", `${fmt((hc / total) * 100, 1)} %`, "k-hc"));
    const lqi = [];
    if (c.show_lqi !== false && this._state(c.lqi_entity)) lqi.push(chip("Zigbee", `${fmt(num(c.lqi_entity), 0)} LQI`, "", "", c.lqi_entity));
    if (!live.length && !index.length && !lqi.length) return "";
    const section = (key, title, chips, summary) => {
      if (!chips.length || c[`show_${key}`] === false) return "";
      const open = this._isOpen(key);
      return `<div class="zl-fold${open ? " open" : ""}">
        <button class="zl-fold-h" data-fold="${key}" aria-expanded="${open}">
          <span class="zl-fold-c" aria-hidden="true">›</span><span>${title}</span>${open ? "" : `<em>${summary}</em>`}
        </button>
        ${open ? `<div class="zl-row">${chips.join("")}</div>` : ""}
      </div>`;
    };
    // résumé affiché quand la section est rabattue
    // période en cours et son prix aux couleurs de la carte (meter_summary_color), sur la ligne rabattue
    const pKind = period?.kind || period?.part?.kind;
    const tariffSum = tariffTxt && c.meter_summary_color !== false && (pKind === "hc" || pKind === "hp")
      ? `<span class="zl-sum k-${pKind}${period.part?.color ? ` tb-${period.part.color}` : ""}">${tariffTxt}</span>` : tariffTxt;
    const liveSum = [pw ? `${fmt(num(c.power_entity), 0)} ${esc(unit(c.power_entity, "VA"))}` : "", tariffSum].filter(Boolean).join(" · ");
    const indexSum = idx.length > 1 ? `Total ${fmt(total, 0)} kWh` : idx.length ? `${fmt(idx[0].v, 0)} kWh` : "";
    if (c.meter_grouped !== false) {
      // contrat Base (un seul index) : l'index en premier, comme sur Gaz et Eau ; sinon la puissance et le tarif d'abord
      const shownLive = c.show_live !== false ? live : [], shownIndex = c.show_index !== false ? index : [];
      const base = this._stats.parts.length === 1 && this._stats.parts[0].kind === "base";
      const chips = [...(base ? [...shownIndex, ...shownLive] : [...shownLive, ...shownIndex]), ...(c.show_live !== false ? lqi : [])];
      if (!chips.length) return "";
      const open = this._isOpen("meter");
      return `<section class="zl-meter"><div class="zl-fold${open ? " open" : ""}">
        <button class="zl-fold-h" data-fold="meter" aria-expanded="${open}">
          <span class="zl-fold-c" aria-hidden="true">›</span><span>Compteur</span>${open ? "" : `<em>${(c.show_live !== false && liveSum) || indexSum}</em>`}
        </button>
        ${open ? `<div class="zl-row">${chips.join("")}</div>` : ""}
      </div></section>`;
    }
    return `<section class="zl-meter">
      ${section("live", "En direct", [...live, ...lqi], liveSum)}
      ${section("index", "Index du compteur", index, indexSum)}
    </section>`;
  }

  /** Section rabattable autour d'un bloc de la carte (cases, graphique) ; rabattue, elle garde un résumé. */
  _fold(key, title, summary, html) {
    const open = this._isOpen(key);
    return `<div class="zl-fold zl-fold-w${open ? " open" : ""}">
      <button class="zl-fold-h" data-fold="${key}" aria-expanded="${open}">
        <span class="zl-fold-c" aria-hidden="true">›</span><span>${esc(title)}</span>${open ? "" : `<em>${summary}</em>`}
      </button>
    </div>${open ? html : ""}`;
  }

  /** Section ouverte : choix fait sur la carte (retenu par le navigateur), sinon réglage de la carte. */
  /** Durée de l'historique : 7, 14 ou 31 jours, au choix sur la carte. Le choix est retenu par le navigateur
   *  tant que la durée réglée dans l'éditeur (days) ne change pas ; la changer dans l'éditeur reprend la main. */
  _viewDays() {
    const cfg = Number(this._config.days) || 14;
    if (this._range === undefined) {
      try { this._range = JSON.parse(localStorage.getItem("zlinky-card:jours") || "null"); } catch (e) { this._range = null; }
    }
    return this._range && this._range.cfg === cfg && [7, 14, 31].includes(this._range.v) ? this._range.v : cfg;
  }

  _rangePicker(n) {
    const v = this._viewDays();
    return `<span class="zl-range" role="group" aria-label="Durée de l'historique">${[7, 14, 31].map((d) =>
      `<button type="button" data-days="${d}" class="${d === v ? "on" : ""}" aria-pressed="${d === v}" title="${d} derniers jours">${d} j</button>`).join("")}</span>${
      n < v ? `<em class="zl-range-n">${n} jours connus</em>` : ""}`;
  }

  _isOpen(key) {
    if (this._folds === undefined) {
      try { this._folds = JSON.parse(localStorage.getItem("zlinky-card:sections") || "{}") || {}; } catch (e) { this._folds = {}; }
    }
    const cfg = this._config[`${key}_open`] !== false;
    const saved = this._folds[key];
    // choix fait sur la carte, tant que le réglage n'a pas changé depuis (ancien format booléen : ignoré)
    if (saved && typeof saved === "object" && saved.cfg === cfg) return !!saved.open;
    return cfg;
  }

  /** Période en cours. Le capteur du ZLinky fait foi : texte (LTARF, PTEC : « HP BLEU », « HC.. ») ou numéro de
   *  l'index en cours (ZHA, active_register_tier_delivered : 1 = HC, 2 = HP ; en Tempo 1 à 6 dans l'ordre des index).
   *  L'index qui a bougé le plus récemment ne l'emporte que si le capteur semble figé (LTARF parfois bloqué côté
   *  Zigbee) : le capteur n'a pas changé depuis 20 minutes et son propre index non plus, alors qu'un autre tourne. */
  _period() {
    const parts = this._stats.parts;
    const raw = this._state(this._config.tariff_entity)?.state;
    const text = raw && !["unknown", "unavailable", "none", ""].includes(String(raw).toLowerCase()) ? String(raw).trim() : null;
    const kindOf = (v) => (/^\s*hc|heures?\s*creuses|\bhc\b/i.test(v) ? "hc" : /^\s*hp|heures?\s*pleines|\bhp\b/i.test(v) ? "hp" : null);
    const labelOf = (p) => (p.kind === "base" ? "BASE" : `${p.kind.toUpperCase()}${p.color ? ` ${TEMPO[p.color].label.toUpperCase()}` : ""}`);
    // index annoncé par le capteur
    let said = null;
    if (text) {
      const tier = /^(?:tier\s*)?([1-9])$/i.exec(text);
      if (tier) said = parts[Number(tier[1]) - 1] || null;
      else {
        const kind = kindOf(text), color = zlColor(text);
        said = parts.find((p) => p.kind === kind && (!p.color || !color || p.color === color)) || null;
      }
    }
    // index qui tourne : dernier changement d'état, s'il est récent et seul en tête
    const changed = (p) => Date.parse(this._state(p.id)?.last_changed || "") || 0;
    const now = Date.now(), FRESH = 20 * 60000;
    const byRecent = parts.filter((p) => p.kind !== "base").map((p) => ({ p, t: changed(p) })).sort((x, y) => y.t - x.t);
    const moving = byRecent.length > 1 && byRecent[0].t > byRecent[1].t && now - byRecent[0].t < FRESH ? byRecent[0].p : null;
    // capteur figé seulement s'il n'a pas changé depuis 20 minutes : juste après un passage HC → HP, l'index HP
    // n'a pas encore bougé alors que l'index HC vient de tourner, et le capteur doit faire foi tout de suite
    const sensorChanged = Date.parse(this._state(this._config.tariff_entity)?.last_changed || "") || 0;
    let part = said, note = "";
    if (moving && (!said || (moving !== said && now - changed(said) > FRESH && now - sensorChanged > FRESH))) {
      part = moving;
      if (text) note = `d'après les index (le ZLinky indique ${text})`;
    } else if (!said && !text) {
      part = this._activePart && this._activePart.kind !== "base" ? this._activePart : null;
    }
    // libellé lisible : les points de remplissage du ZLinky sont retirés (« HC.. » → « HC »)
    const clean = (v) => v.replace(/[.\s]+$/, "").replace(/\.{2,}/g, " ").trim() || v;
    if (!part) return text ? { label: clean(text), kind: kindOf(text), part: null, note: "" } : null;
    // libellé : le texte du ZLinky s'il correspond, sinon le nom de l'index (un numéro ZHA n'est pas parlant)
    const keepText = text && part === said && kindOf(text) === part.kind;
    return { label: keepText ? clean(text) : labelOf(part), kind: part.kind === "base" ? null : part.kind, part, note };
  }

  /** Période tarifaire en cours, affichée sous la puissance. */
  _tariff() {
    const p = this._period();
    return p ? `<div class="hero-p"${p.note ? ` title="${esc(p.note)}"` : ""}>Période : ${esc(p.label)}</div>` : "";
  }

  /** Pastilles Tempo : accepte aussi les couleurs écrites par le ZLinky (BLEU, BLAN, ROUG). */
  _pill(entity, label) {
    let st = this._state(entity);
    // sans capteur RTE pour aujourd'hui : couleur de la période en cours du ZLinky
    if (!st && label === "Aujourd'hui") { st = this._state(this._config.tariff_entity); entity = this._config.tariff_entity; }
    const t = st ? TEMPO[zlColor(st.state)] : null;
    return `<div class="pill ${t ? t.cls : "t-none"}" title="${esc(entity)}">
      <span class="dot"></span><span class="pill-l">${tempoLabel(label, entity, st)}</span>
      <span class="pill-v">${t ? t.label : "Non publié"}</span></div>`;
  }

  _livePower() {
    const st = this._state(this._config.power_entity);
    if (!st) return "";
    const kva = ZL.kva(st.state, st.attributes?.unit_of_measurement);
    return kva !== null ? `<div class="hero-p">Puissance actuelle ${fmt(kva, 2)} kVA</div>` : "";
  }

  _zlFooter(yesterday) {
    const bits = ["Données du ZLinky en direct (statistiques Home Assistant)"];
    if (this._config.show_cost) {
      const abo = this._subscription ? `abonnement compris (${euro(this._subscription)}/mois)` : "hors abonnement";
      const src = { card: "saisi dans la carte", energy: "du tableau Énergie", tempo: "Tempo de chaque index", cost: "enregistré par Home Assistant" };
      const from = (this._priceSource || []).map((k) => src[k]).filter(Boolean);
      bits.push(!from.length || (yesterday && yesterday.total && yesterday.cost === null)
        ? "prix introuvables pour certains index, coûts masqués"
        : `coûts estimés ${abo}, au prix ${from.join(" et ")}`);
    }
    return `<footer>${bits.join(", ")}.</footer>`;
  }
}

/* --------------------------------------------------------------- éditeur */

const ZL_FIELDS = [
  { name: "hc_entity", selector: { entity: { domain: "sensor" } } },
  { name: "hp_entity", selector: { entity: { domain: "sensor" } } },
  { name: "base_entity", selector: { entity: { domain: "sensor" } } },
  ...ZL_TEMPO_PARTS.map((p) => ({ name: p.conf, selector: { entity: { domain: "sensor" } } })),
  { name: "power_entity", selector: { entity: { domain: "sensor" } } },
  { name: "tariff_entity", selector: { entity: { domain: "sensor" } } },
  { name: "current_entity", selector: { entity: { domain: "sensor" } } },
  { name: "voltage_entity", selector: { entity: { domain: "sensor" } } },
  { name: "max_power_entity", selector: { entity: { domain: "sensor" } } },
  { name: "lqi_entity", selector: { entity: { domain: "sensor" } } },
  { name: "ccasn_entity", selector: { entity: { domain: "sensor" } } },
  { name: "show_ccasn", selector: { boolean: {} } },
  { name: "ccasn_prev_entity", selector: { entity: { domain: "sensor" } } },
  { name: "show_ccasn_prev", selector: { boolean: {} } },
  { name: "message_entity", selector: { entity: { domain: "sensor" } } },
  { name: "message2_entity", selector: { entity: { domain: "sensor" } } },
  { name: "show_messages", selector: { boolean: {} } },
  { name: "message_test", selector: { boolean: {} } },
  { name: "title", selector: { text: {} } },
  SCHEMA.find((s) => s.name === "days"),
  { name: "subscribed_power", selector: { number: { min: 3, max: 36, step: 3, mode: "box", unit_of_measurement: "kVA" } } },
  { name: "show_subtitle", selector: { boolean: {} } },
  { name: "subtitle", selector: { text: {} } },
  { name: "show_status", selector: { boolean: {} } },
  { name: "live_minutes", selector: { number: { min: 1, max: 60, step: 1, mode: "box", unit_of_measurement: "min" } } },
  { name: "show_power_now", selector: { boolean: {} } },
  { name: "show_current", selector: { boolean: {} } },
  { name: "show_voltage", selector: { boolean: {} } },
  { name: "show_max_power", selector: { boolean: {} } },
  { name: "show_tariff", selector: { boolean: {} } },
  { name: "show_price", selector: { boolean: {} } },
  { name: "show_index_total", selector: { boolean: {} } },
  { name: "show_index_hc", selector: { boolean: {} } },
  { name: "show_lqi", selector: { boolean: {} } },
  { name: "three_phase", selector: { boolean: {} } },
  { name: "show_phases", selector: { boolean: {} } },
  { name: "meter_grouped", selector: { boolean: {} } },
  { name: "meter_open", selector: { boolean: {} } },
  { name: "show_meter", selector: { boolean: {} } },
  { name: "show_details", selector: { boolean: {} } },
  { name: "show_hc_ratio", selector: { boolean: {} } },
  { name: "show_period_picker", selector: { boolean: {} } },
  { name: "meter_summary_color", selector: { boolean: {} } },
  { name: "show_scale", selector: { boolean: {} } },
  { name: "chart_split", selector: { boolean: {} } },
  { name: "chart_totals", selector: { boolean: {} } },
  { name: "temperature_entity", selector: { entity: { domain: "sensor", device_class: "temperature" } } },
  { name: "show_power_curve", selector: { boolean: {} } },
  { name: "show_live", selector: { boolean: {} } },
  { name: "live_open", selector: { boolean: {} } },
  { name: "show_index", selector: { boolean: {} } },
  { name: "index_open", selector: { boolean: {} } },
  { name: "show_totals", selector: { boolean: {} } },
  { name: "totals_open", selector: { boolean: {} } },
  { name: "show_chart", selector: { boolean: {} } },
  { name: "chart_open", selector: { boolean: {} } },
  { name: "show_cost", selector: { boolean: {} } },
  { name: "energy_prices", selector: { boolean: {} } },
  { name: "subscription_price", selector: { number: { min: 0, max: 200, step: 0.01, mode: "box", unit_of_measurement: "€/mois" } } },
  { name: "hc_price", selector: { number: { min: 0, max: 2, step: 0.0001, mode: "box", unit_of_measurement: "€/kWh" } } },
  { name: "hp_price", selector: { number: { min: 0, max: 2, step: 0.0001, mode: "box", unit_of_measurement: "€/kWh" } } },
  { name: "base_price", selector: { number: { min: 0, max: 2, step: 0.0001, mode: "box", unit_of_measurement: "€/kWh" } } },
  SCHEMA.find((s) => s.name === "theme"),
  { name: "show_tempo", selector: { boolean: {} } },
  { name: "show_ecowatt", selector: { boolean: {} } },
  { name: "show_week", selector: { boolean: {} } },
  { name: "tiles_horizontal", selector: { boolean: {} } },
  { name: "show_power", selector: { boolean: {} } },
  SCHEMA.find((s) => s.name === "font_size"),
  { name: "tempo_today", selector: { entity: { domain: "sensor" } } },
  { name: "tempo_tomorrow", selector: { entity: { domain: "sensor" } } },
  { name: "tempo_info", selector: { entity: { domain: "sensor" } } },
  { name: "ecowatt", selector: { entity: { domain: "sensor" } } },
].filter(Boolean);

/** Éditeur rangé dans l'ordre de la carte, par blocs dépliables. Les réglages des deux sections séparées
 *  n'apparaissent que si la section « Compteur » n'est pas regroupée. */
const ZL_BLOCKS = (grouped) => [
  ["Capteurs du ZLinky", ["hc_entity", "hp_entity", "base_entity", ...ZL_TEMPO_PARTS.map((p) => p.conf), "power_entity", "tariff_entity",
    "current_entity", "voltage_entity", "max_power_entity", "ccasn_entity", "ccasn_prev_entity", "lqi_entity"], true],
  ["Apparence", ["theme", "font_size"]],
  ["En-tête : titre, sous-titre et état", ["title", "show_subtitle", "subtitle", "show_status", "live_minutes"]],
  ["Tempo", ["show_tempo", "tempo_today", "tempo_tomorrow", "tempo_info"]],
  ["Messages du compteur", ["show_messages", "message_entity", "message2_entity", "message_test"]],
  ["Jour affiché et heure par heure", ["show_period_picker", "show_hc_ratio", "show_power_curve", "show_scale", "show_details"]],
  ["Coûts et prix", ["show_cost", "energy_prices", "subscription_price", "hc_price", "hp_price", "base_price"]],
  ["Compteur", ["show_meter", "meter_grouped", ...(grouped ? ["meter_open", "show_live", "meter_summary_color"] : ["show_live", "live_open", "meter_summary_color"]),
    "show_power_now", "show_current", "show_voltage", "show_max_power", "show_ccasn", "show_ccasn_prev", "show_tariff", "show_price",
    ...(grouped ? ["show_index"] : ["show_index", "index_open"]), "show_index_total", "show_index_hc", "show_lqi", "three_phase", "show_phases"]],
  ["Semaine, mois et année", ["show_totals", "totals_open", "show_week", "tiles_horizontal"]],
  ["Historique", ["show_chart", "chart_open", "days", "chart_split", "chart_totals", "temperature_entity"]],
  ["Puissance maximale et EcoWatt", ["show_power", "subscribed_power", "show_ecowatt", "ecowatt"]],
];
const zlSchema = (grouped) => ZL_BLOCKS(grouped).map(([title, names, expanded]) => ({
  type: "expandable", name: "", flatten: true, title, expanded: !!expanded,
  schema: names.map((n) => ZL_FIELDS.find((f) => f.name === n)).filter(Boolean),
}));
// deux listes fixes : le formulaire garde ses blocs ouverts tant que le regroupement ne change pas
const ZL_SCHEMAS = { grouped: zlSchema(true), separate: zlSchema(false) };
const ZL_SCHEMA = (config) => (config.meter_grouped !== false ? ZL_SCHEMAS.grouped : ZL_SCHEMAS.separate);

const ZL_LABELS = {
  ...LABELS,
  hc_entity: "Index heures creuses du ZLinky (kWh ou Wh ; contrat HC/HP)",
  hp_entity: "Index heures pleines du ZLinky (kWh ou Wh)",
  base_entity: "Index Base du ZLinky (seulement sans heures creuses / pleines)",
  power_entity: "Puissance apparente du ZLinky (VA, facultatif : pic par jour et puissance actuelle)",
  tariff_entity: "Période tarifaire en cours du ZLinky (LTARF ou PTEC en Zigbee2MQTT, active_register_tier_delivered en ZHA ; facultatif)",
  current_entity: "Courant du ZLinky (IRMS1, facultatif ; en triphasé, IRMS2 et IRMS3 sont trouvés tout seuls)",
  voltage_entity: "Tension du ZLinky (URMS1, facultatif ; en triphasé, URMS2 et URMS3 sont trouvés tout seuls)",
  max_power_entity: "Puissance maximale du jour (SMAXSN, facultatif)",
  lqi_entity: "Qualité du lien Zigbee (linkquality, facultatif : donnée de diagnostic)",
  show_subtitle: "Sous-titre sous le titre de la carte",
  subtitle: "Texte du sous-titre (vide : « Compteur Linky »)",
  show_status: "État « En direct · il y a … min » (à droite, ou dans le sous-titre avec Tempo)",
  live_minutes: "« En direct » si une mesure a changé depuis moins de … minutes",
  show_power_now: "Puissance",
  show_current: "Courant",
  show_voltage: "Tension",
  show_max_power: "Pic du jour",
  show_tariff: "Tarif en cours",
  show_price: "Prix du kWh (Base, HC et HP ; en Tempo, ceux de la couleur en cours)",
  show_index_total: "Total des index",
  show_index_hc: "Part des heures creuses (index)",
  show_lqi: "Qualité du lien Zigbee (LQI)",
  three_phase: "Triphasé : une valeur par phase pour le courant, la tension et le pic, et la puissance totale (trouvés à côté des capteurs choisis)",
  show_phases: "Triphasé : case « Puissance par phase »",
  meter_grouped: "Une seule section « Compteur » (en direct et index) ; coupé : deux sections séparées",
  meter_open: "Section « Compteur » ouverte au départ (rabattable d'un clic sur la carte)",
  ccasn_entity: "Puissance active moyenne sur 30 minutes (CCASN, facultatif)",
  show_ccasn: "Afficher la puissance des 30 dernières minutes",
  ccasn_prev_entity: "Puissance active des 30 minutes précédentes (CCASN-1, facultatif)",
  show_ccasn_prev: "Afficher la puissance des 30 minutes précédentes",
  message_entity: "Message 1 du compteur (MSG1, facultatif)",
  message2_entity: "Message 2 du compteur (MSG2, facultatif)",
  show_messages: "Afficher les messages du compteur en fenêtre (fermeture par ×, retour si le message change)",
  message_test: "Tester la fenêtre de message (à couper après l'essai)",
  show_live: "Afficher les mesures en direct (puissance, courant, tension, tarif et prix)",
  show_index: "Afficher les index du compteur",
  show_totals: "Afficher la section « Semaine, mois et année »",
  show_chart: "Afficher la section « Historique » (graphique des derniers jours)",
  live_open: "Section « En direct » ouverte au départ (rabattable d'un clic sur la carte)",
  index_open: "Section « Index du compteur » ouverte au départ (rabattable d'un clic sur la carte)",
  totals_open: "Section « Semaine, mois et année » ouverte au départ (rabattable d'un clic sur la carte)",
  chart_open: "Section « Historique » (graphique des derniers jours) ouverte au départ (rabattable d'un clic sur la carte)",
  show_details: "Afficher le détail du jour (énergie et coût par index, abonnement, total)",
  show_scale: "Afficher l'échelle des graphiques (valeurs en kWh à gauche et lignes horizontales)",
  chart_split: "Tempo : découper chaque barre par index réel (bleu, blanc, rouge ; HC claire, HP foncée), la nuit appartenant au jour Tempo de la veille",
  temperature_entity: "Température extérieure (facultatif) : courbe de la moyenne du jour sur l'historique, minimum et maximum au survol ; capteur avec statistiques (state_class: measurement)",
  chart_totals: "Afficher le total au-dessus des barres quand elles sont assez larges (7 jours sur un téléphone)",
  show_power_curve: "Ligne de la puissance (capteur de puissance apparente, SINSTS) par-dessus le graphique heure par heure, de 0 h à maintenant, avec un point qui bat en direct",
  show_period_picker: "Afficher le calendrier pour choisir un jour ou une période (semaine, mois, année, du … au …) : total et coût de la période",
  meter_summary_color: "Ligne « Compteur » rabattue : période en cours (HP / HC) et son prix aux couleurs de la carte",
  show_hc_ratio: "Afficher la part des heures creuses du jour et du mois en haut de la carte (contrat HC/HP ou Tempo)",
  show_meter: "Afficher le compteur en direct (puissance, courant, tarif et prix, index, part HC)",
  hc_blue_entity: "Tempo : index HC jour bleu",
  hp_blue_entity: "Tempo : index HP jour bleu",
  hc_white_entity: "Tempo : index HC jour blanc",
  hp_white_entity: "Tempo : index HP jour blanc",
  hc_red_entity: "Tempo : index HC jour rouge",
  hp_red_entity: "Tempo : index HP jour rouge",
  energy_prices: "Prendre les prix du tableau Énergie (les prix saisis ci-dessous restent prioritaires)",
  subscription_price: "Abonnement mensuel TTC (facultatif : ajouté au coût, au prorata)",
  hc_price: "Prix du kWh en heures creuses, TTC (facultatif : remplace celui du tableau Énergie)",
  hp_price: "Prix du kWh en heures pleines, TTC (facultatif : remplace celui du tableau Énergie)",
  base_price: "Prix du kWh, option Base, TTC (facultatif)",
  show_tempo: "Afficher Tempo (couleurs d'aujourd'hui et de demain, capteurs RTE)",
};

const ZlinkyCardEditor = makeEditor(ZL_SCHEMA, ZL_LABELS, ZL_DEFAULTS, HC_HP_COLORS);

/* ---------------------------------------------------------- enregistrement */

if (typeof customElements !== "undefined") {
  const define = (name, cls) => { if (!customElements.get(name)) customElements.define(name, cls); };
  define("zlinky-card", ZlinkyCard);
  define("zlinky-card-editor", ZlinkyCardEditor);
  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === "zlinky-card")) {
    window.customCards.push({
      type: "zlinky-card",
      name: "Carte ZLinky",
      description: "Consommation du LiXee ZLinky en direct (statistiques Home Assistant), présentée comme la carte Enedis Linky New.",
      preview: false,
    });
  }
  console.info(`%c ZLINKY-CARD %c ${CARD_VERSION} © Marlboro62 `, "background:#96d21f;color:#1a2434;font-weight:700", "background:#1d93e3;color:#fff");
}

})();
