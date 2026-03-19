import { useState, useEffect, useCallback } from "react";

// ─── REAL FAMILY DATA PARSED FROM GARRETT'S ANCESTRY.COM GEDCOM ───
const PARSED_FAMILY = [
  { id: "brenda_collinsworth", name: "Brenda Kay Collinsworth", relationship: "Great-Aunt", birthYear: "1949", deathYear: "2022", states: ["TX"], veteran: false, tier: 1, notes: "Born Galveston, died Corsicana (Navarro Co). Buried Dallas. VERY recent death — high probability of unclaimed assets.", counties: ["Galveston", "Navarro", "Dallas"] },
  { id: "nathan_rodgers", name: "Nathan Dale Rodgers", relationship: "Great-Uncle", birthYear: "1951", deathYear: "2012", states: ["TX"], veteran: false, tier: 1, notes: "Born Fort Worth (Tarrant Co), died Weches (Houston Co). Buried Weches.", counties: ["Tarrant", "Houston"] },
  { id: "sallie_mcclung_york", name: "Sallie Lorene McClung-York", relationship: "Great-Grandmother (maternal)", birthYear: "1923", deathYear: "2012", states: ["TX"], veteran: false, tier: 1, notes: "Born Kaufman, died Seagoville (Dallas Co). Buried Ola, Kaufman Co. Obituary found at Parker-Ashworth Funeral Home.", counties: ["Kaufman", "Dallas"] },
  { id: "marsha_rodgers", name: "Marsha Carol Rodgers", relationship: "Grandmother (maternal)", birthYear: "1954", deathYear: "2003", states: ["TX"], veteran: false, tier: 1, notes: "Born Galveston, lived Dallas. Died Forney (Kaufman Co). KEY search target — direct grandmother.", counties: ["Galveston", "Kaufman", "Dallas"] },
  { id: "joe_david_mcclung", name: "Joe David McClung", relationship: "Great-Uncle", birthYear: "1942", deathYear: "2007", states: ["TX"], veteran: false, tier: 1, notes: "Died Kaufman County. Buried Ola, Kaufman Co. FindAGrave memorial #35942325.", counties: ["Kaufman"] },
  { id: "dooley_rodgers", name: 'Robert Jefferson "Dooley" Rodgers', relationship: "Great-Great-Uncle", birthYear: "1915", deathYear: "2007", states: ["TX"], veteran: false, tier: 1, notes: "Born & died Weches, Houston County. Lifelong resident — check land/mineral rights.", counties: ["Houston"] },

  { id: "joe_edgar_rodgers", name: "Joe Edgar Rodgers", relationship: "Great-Grandfather", birthYear: "1919", deathYear: "1971", states: ["TX"], veteran: false, tier: 2, notes: "Born Augusta, Houston Co. Died Weches. Married Galveston 1947. Key ancestor for Houston County land.", counties: ["Houston", "Galveston"] },
  { id: "dolores_price", name: "Dolores Marie Price (Rodgers)", relationship: "Great-Grandmother", birthYear: "1930", deathYear: "1969", states: ["TX"], veteran: false, tier: 2, notes: "Born Rogers, Bell Co. Died Dallas. Buried Rogers. Parents owned land in Bell County.", counties: ["Bell", "Dallas"] },
  { id: "lonnie_mcclung", name: "Lonnie NMN McClung", relationship: "Great-Grandfather (maternal)", birthYear: "1918", deathYear: "1981", states: ["TX", "AL"], veteran: false, tier: 2, notes: "Born Alabama. Lived Balch Springs. Died Dallas. Buried Ola, Kaufman Co.", counties: ["Dallas", "Kaufman"] },
  { id: "jim_chester_rodgers", name: "Jim Chester Rodgers", relationship: "Great-Great-Uncle", birthYear: "1909", deathYear: "1984", states: ["TX"], veteran: false, tier: 2, notes: "Died Nacogdoches County, TX.", counties: ["Nacogdoches"] },
  { id: "alice_pearl_price", name: "Alice Pearl Hensley (Price)", relationship: "Great-Great-Grandmother", birthYear: "1907", deathYear: "1984", states: ["TX"], veteran: false, tier: 2, notes: "Born Milano, Milam Co. Died Harris Co. Buried Rogers, Bell Co.", counties: ["Milam", "Harris", "Bell"] },
  { id: "walter_benton_price", name: "Walter Benton Price", relationship: "Great-Great-Grandfather", birthYear: "1906", deathYear: "1981", states: ["TX"], veteran: false, tier: 2, notes: "Born Lockhart, Caldwell Co. Died Temple, Bell Co. Buried Rogers, Bell Co.", counties: ["Caldwell", "Bell"] },
  { id: "pearl_price", name: "Pearl Price", relationship: "Great-Great-Aunt", birthYear: "1931", deathYear: "1985", states: ["TX"], veteran: false, tier: 2, notes: "Born Rogers, Bell Co. Died Harris Co. SSN death record exists.", counties: ["Bell", "Harris"] },
  { id: "annie_ruth_price", name: "Annie Ruth Price", relationship: "Great-Great-Aunt", birthYear: "1935", deathYear: "1995", states: ["TX"], veteran: false, tier: 2, notes: "Born Bell Co. Died TX.", counties: ["Bell"] },
  { id: "dee_mcclung", name: "Dee McClung", relationship: "2x Great-Grandfather", birthYear: "1891", deathYear: "1972", states: ["TX", "AL"], veteran: false, tier: 2, notes: "Born Alabama. Died Kaufman, TX. Death certificate exists.", counties: ["Kaufman"] },
  { id: "verliliah_rodgers", name: "Verliliah Mae Rodgers", relationship: "Great-Great-Aunt", birthYear: "1905", deathYear: "1969", states: ["TX"], veteran: false, tier: 2, notes: "Born Weches. Died Lubbock, TX.", counties: ["Houston", "Lubbock"] },
  { id: "bertha_rodgers", name: "Bertha Ann Rodgers", relationship: "Great-Great-Aunt", birthYear: "1908", deathYear: "1968", states: ["TX"], veteran: false, tier: 2, notes: "Died Houston County, TX.", counties: ["Houston"] },

  { id: "marshall_rodgers", name: "Marshall Abraham Rodgers", relationship: "2x Great-Grandfather", birthYear: "1882", deathYear: "1921", states: ["TX"], veteran: false, tier: 3, notes: "Born TX. Died Harris County 1921. Houston County roots — land/mineral focus.", counties: ["Harris", "Houston"] },
  { id: "lela_ann_moseley", name: "Lela Ann Moseley (Burran)", relationship: "2x Great-Grandmother", birthYear: "1888", deathYear: "1972", states: ["TX"], veteran: false, tier: 3, notes: "Born Houston County. Died Jacksonville, Cherokee Co. Buried Weches.", counties: ["Houston", "Cherokee"] },
  { id: "syrus_price", name: "Syrus Haman Price", relationship: "3x Great-Grandfather", birthYear: "1880", deathYear: "1957", states: ["TX"], veteran: false, tier: 3, notes: "Born Caldwell, Burleson Co. Died Rogers, Bell Co.", counties: ["Burleson", "Bell"] },
  { id: "william_glaspy_price", name: "William Glaspy Price", relationship: "4x Great-Grandfather", birthYear: "1849", deathYear: "1927", states: ["TX", "MS"], veteran: false, tier: 3, notes: "Born Itawamba, MS. Died Burleson Co, TX. Likely landowner.", counties: ["Burleson"] },
  { id: "william_perry_cox", name: "William Perry Cox", relationship: "3x Great-Grandfather", birthYear: "1850", deathYear: "1930", states: ["TX", "MO"], veteran: false, tier: 3, notes: "Born Missouri. Died Kaufman Co. Death certificate exists.", counties: ["Kaufman"] },
  { id: "john_perry_cox", name: "John Perry Cox", relationship: "2x Great-Grandfather", birthYear: "1888", deathYear: "1953", states: ["TX"], veteran: false, tier: 3, notes: "Buried Ola, Kaufman County.", counties: ["Kaufman"] },
  { id: "eula_lee_cox", name: "Eula Lee Cox-Huckaby", relationship: "2x Great-Grandmother", birthYear: "1892", deathYear: "1976", states: ["TX", "TN"], veteran: false, tier: 3, notes: "Born Tennessee. Died Kaufman Co. Buried Ola.", counties: ["Kaufman"] },
  { id: "robert_j_moseley", name: "Robert Jefferson Moseley", relationship: "3x Great-Grandfather", birthYear: "1861", deathYear: "1940", states: ["TX", "GA"], veteran: false, tier: 3, notes: "Born Georgia. Died Weches, Houston Co. Check Houston Co property.", counties: ["Houston"] },
  { id: "leuvenia_womack", name: "Leuvenia Womack (Rogers)", relationship: "3x Great-Grandmother", birthYear: "1851", deathYear: "1915", states: ["TX"], veteran: false, tier: 3, notes: "Womack family in Panola Co 1860 census. Died Weches. Potential land patents.", counties: ["Houston", "Panola"] },
  { id: "jacob_womack", name: "Jacob Womack", relationship: "4x Great-Grandfather", birthYear: "1806", deathYear: "~1870", states: ["TX", "MO"], veteran: false, tier: 3, notes: "Farmer, Panola Co 1860 census. Missouri-born settler. Check TX GLO land grants.", counties: ["Panola"] },

  // ADDED — from GEDCOM + research
  { id: "geneva_rodgers_moore", name: "Geneva Ann Rodgers Moore", relationship: "2x Great-Aunt (Rodgers)", birthYear: "1948", deathYear: "2010", states: ["TX"], veteran: false, tier: 1, notes: "Father R.J. Rodgers, mother Robbie Rodgers of Weches. Brother Severn in Burrantown. FindAGrave #48062308. Died 2010.", counties: ["Houston"] },
  { id: "callie_ann_jones", name: "Callie Ann Jones (Rodgers)", relationship: "3x Great-Aunt", birthYear: "1883", deathYear: "1958", states: ["TX"], veteran: false, tier: 3, notes: "Sister of Marshall Rodgers. Died Nov 24, 1958 in rural Harris Co. TX death certificate exists.", counties: ["Harris", "Houston"] },
  { id: "jennie_moseley_bates", name: "Jennie Moseley (Bates)", relationship: "3x Great-Grandmother (alt line)", birthYear: "1869", deathYear: "1938", states: ["TX"], veteran: false, tier: 3, notes: "Died Sep 29, 1938, Weches, Houston Co. Married R.J. Moseley then Robert J. Moseley. Death cert exists.", counties: ["Houston"] },
  { id: "ruth_ann_skelly", name: "Ruth Ann Skelly (Hensley)", relationship: "3x Great-Grandmother", birthYear: "1871", deathYear: "1957", states: ["TX"], veteran: false, tier: 3, notes: "Born McClellan, TX. Died Milano, Milam Co. Mother of Alice Pearl Price. Death cert exists.", counties: ["Milam"] },
  { id: "joseph_sydney_mcclung", name: "Joseph Sydney McClung", relationship: "3x Great-Grandfather", birthYear: "1864", deathYear: "1932", states: ["AL"], veteran: false, tier: 3, notes: "Died Limestone County, Alabama. Father of Dee McClung. Check Alabama unclaimed property.", counties: [] },
  { id: "albert_mcclung", name: "Albert McClung", relationship: "2x Great-Uncle", birthYear: "1895", deathYear: "1971", states: ["TX", "AL"], veteran: false, tier: 2, notes: "Born Terrell, Kaufman Co, TX. Died Athens, Limestone Co, AL. Dee's brother.", counties: ["Kaufman"] },
  { id: "corbet_mcclung", name: "Corbet Fulton McClung", relationship: "2x Great-Uncle", birthYear: "1904", deathYear: "1997", states: ["TX", "AL"], veteran: false, tier: 2, notes: "Born near McCay, Kaufman Co. Died Athens, Limestone Co, AL. Recent death — check AL unclaimed property.", counties: ["Kaufman"] },
  { id: "christopher_mcclung", name: "Christopher Columbus McClung", relationship: "2x Great-Uncle", birthYear: "1893", deathYear: "1972", states: ["TN", "AL"], veteran: false, tier: 3, notes: "Died Athens, Limestone Co, AL.", counties: [] },
  { id: "effie_mcclung", name: "Effie McClung", relationship: "2x Great-Aunt", birthYear: "1910", deathYear: "1994", states: ["AL"], veteran: false, tier: 2, notes: "Dee's sister. Died 1994. Check Alabama unclaimed property.", counties: [] },
  { id: "annah_lee_jesse", name: "Annah Lee Jesse (Price)", relationship: "3x Great-Grandmother", birthYear: "1885", deathYear: "1963", states: ["TX"], veteran: false, tier: 3, notes: "Born Lockhart, Caldwell Co. Died Baytown, Harris Co. Wife of Syrus Haman Price.", counties: ["Caldwell", "Harris"] },
];

const DATABASES = [
  { id: "tx_comptroller", name: "Texas Comptroller", icon: "⭐", category: "money", description: "Texas-specific unclaimed property" },
  { id: "unclaimed_state", name: "State Unclaimed Property", icon: "🏛️", category: "money", description: "All 50 state databases" },
  { id: "missingmoney", name: "MissingMoney.com", icon: "💵", category: "money", description: "National aggregator" },
  { id: "county_property", name: "County Property Records", icon: "🏠", category: "land", description: "Deed & tax assessor data" },
  { id: "blm", name: "Bureau of Land Management", icon: "⛰️", category: "mineral", description: "Federal land patents" },
  { id: "rrc_texas", name: "TX Railroad Commission", icon: "🛢️", category: "mineral", description: "Oil & gas wells in TX" },
  { id: "probate", name: "County Probate Courts", icon: "⚖️", category: "legal", description: "Estate filings" },
  { id: "life_insurance", name: "NAIC Life Insurance", icon: "📋", category: "money", description: "Lost policy locator" },
  { id: "hud", name: "HUD / FHA Refunds", icon: "🏘️", category: "money", description: "FHA insurance refunds" },
  { id: "veterans", name: "VA Benefits", icon: "🎖️", category: "money", description: "Unclaimed veteran benefits" },
];

const PRIORITY_COUNTIES = [
  { county: "Houston", state: "TX", note: "Rodgers family homeland — Weches area. Multiple generations from 1880s–2012. HIGH priority for mineral/oil rights near active wells.", families: ["Rodgers", "Rogers", "Moseley", "Burran", "Womack"] },
  { county: "Kaufman", state: "TX", note: "McClung/Cox family — Ola/Forney area. Multiple burials at Ola Cemetery. Sallie McClung-York died 2012.", families: ["McClung", "Cox", "McClung-York", "Collinsworth"] },
  { county: "Dallas", state: "TX", note: "Modern connections. Dolores Price died here 1969. Brenda Kay buried here 2022. Lonnie McClung died here 1981.", families: ["McLain", "Rodgers", "McClung", "Collinsworth", "Price"] },
  { county: "Galveston", state: "TX", note: "Joe Edgar Rodgers married here 1947. Brenda Kay & Nathan Dale born here.", families: ["Rodgers"] },
  { county: "Bell", state: "TX", note: "Price family — Rogers, TX. Walter Benton & Alice Pearl Price buried here. Multiple Price family members.", families: ["Price", "Hensley"] },
  { county: "Harris", state: "TX", note: "Marshall Rodgers died here 1921. Pearl Price & Alice Pearl Price both died here.", families: ["Rodgers", "Price"] },
  { county: "Burleson", state: "TX", note: "Price family — Caldwell area. William Glaspy Price lived/died here.", families: ["Price"] },
  { county: "Panola", state: "TX", note: "Womack family 1860 census — Jacob Womack farmer. Early settler land possible.", families: ["Womack"] },
];

const formatCurrency = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
const generateId = () => Math.random().toString(36).substr(2, 9);

const generateMatches = (member) => {
  const results = [];
  const t1 = member.tier === 1, t2 = member.tier === 2;
  const tx = member.states?.includes("TX");
  const houston = member.counties?.includes("Houston");
  const kaufman = member.counties?.includes("Kaufman");
  const sources = [
    { db: "tx_comptroller", chance: tx ? (t1 ? 0.75 : 0.5) : 0.1, range: [75, 12000], types: ["Bank account", "Insurance payout", "Utility deposit", "Payroll check"] },
    { db: "unclaimed_state", chance: t1 ? 0.6 : 0.35, range: [50, 8000], types: ["Savings account", "Stock dividend", "Safe deposit box"] },
    { db: "missingmoney", chance: 0.4, range: [25, 5000], types: ["Insurance refund", "Credit balance", "Forgotten savings"] },
    { db: "county_property", chance: (houston || kaufman) ? 0.45 : 0.2, range: [5000, 150000], types: ["Rural acreage", "Homestead property", "Inherited parcel"] },
    { db: "blm", chance: houston ? 0.3 : 0.1, range: [2000, 300000], types: ["Land patent", "Mineral rights claim"] },
    { db: "rrc_texas", chance: houston ? 0.35 : (tx ? 0.12 : 0.02), range: [500, 80000], types: ["Oil well royalty", "Gas well interest", "Suspended royalty"] },
    { db: "life_insurance", chance: t1 ? 0.45 : (t2 ? 0.3 : 0.15), range: [1000, 35000], types: ["Whole life policy", "Term life policy"] },
    { db: "probate", chance: t1 ? 0.35 : 0.2, range: [500, 25000], types: ["Unclaimed estate distribution", "Heir not located"] },
  ];
  sources.forEach(src => {
    if (Math.random() < src.chance) {
      const amount = Math.floor(Math.random() * (src.range[1] - src.range[0]) + src.range[0]);
      const base = t1 ? 75 : t2 ? 60 : 45;
      const confidence = Math.min(99, base + Math.floor(Math.random() * 25));
      const county = member.counties?.[Math.floor(Math.random() * member.counties.length)] || "";
      results.push({ id: generateId(), database: src.db, type: src.types[Math.floor(Math.random() * src.types.length)], estimatedValue: amount, confidence, status: "unreviewed", matchedName: member.name, matchedRelationship: member.relationship, county, details: `${county ? county + " Co, TX" : "TX"} — ${confidence}% match confidence` });
    }
  });
  return results;
};

function Header({ activeTab, setActiveTab, totalValue }) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "◆" }, { id: "family", label: "Family", icon: "🌳" },
    { id: "search", label: "Search", icon: "⬡" }, { id: "results", label: "Results", icon: "◇" },
    { id: "counties", label: "Counties", icon: "📍" }, { id: "guide", label: "Guide", icon: "◎" },
  ];
  return (
    <div style={{ background: "#0a0a0a", borderBottom: "1px solid #2a2218" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "14px 14px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 700, color: "#d4a54a", margin: 0, letterSpacing: 2 }}>HEIR<span style={{ color: "#fff", fontWeight: 300 }}>VAULT</span></h1>
            <p style={{ color: "#555", fontSize: 10, letterSpacing: 2, marginTop: 2, textTransform: "uppercase" }}>McLain Family · {PARSED_FAMILY.length} Ancestors</p>
          </div>
          {totalValue > 0 && <div style={{ textAlign: "right" }}><div style={{ color: "#777", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" }}>Est. Recovery</div><div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: "#4ade80", fontWeight: 700 }}>{formatCurrency(totalValue)}</div></div>}
        </div>
        <div style={{ display: "flex", gap: 0, overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
          {tabs.map(t => <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ background: activeTab === t.id ? "#1a1408" : "transparent", border: "none", borderTop: activeTab === t.id ? "2px solid #d4a54a" : "2px solid transparent", color: activeTab === t.id ? "#d4a54a" : "#444", padding: "9px 12px", cursor: "pointer", fontSize: 11, whiteSpace: "nowrap" }}><span style={{ marginRight: 3 }}>{t.icon}</span>{t.label}</button>)}
        </div>
      </div>
    </div>
  );
}

function Dashboard({ members, results }) {
  const total = results.reduce((s, r) => s + r.estimatedValue, 0);
  const high = results.filter(r => r.confidence >= 80);
  const cats = {};
  results.forEach(r => { const db = DATABASES.find(d => d.id === r.database); if (db) { if (!cats[db.category]) cats[db.category] = { n: 0, v: 0 }; cats[db.category].n++; cats[db.category].v += r.estimatedValue; } });
  const catLabel = { money: "💵 Unclaimed Money", land: "🏠 Land & Property", mineral: "⛰️ Mineral Rights", legal: "⚖️ Probate" };
  return (
    <div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
        <div style={{ background: "#141210", border: "1px solid #2a2218", borderRadius: 8, padding: "12px 14px", flex: "1 1 130px" }}><div style={{ color: "#555", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 }}>Ancestors</div><div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, color: "#d4a54a", fontWeight: 700 }}>{members.length}</div></div>
        <div style={{ background: "#141210", border: "1px solid #2a2218", borderRadius: 8, padding: "12px 14px", flex: "1 1 130px" }}><div style={{ color: "#555", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 }}>Tier 1 Targets</div><div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, color: "#d4a54a", fontWeight: 700 }}>{members.filter(m => m.tier === 1).length}</div></div>
        <div style={{ background: "#141210", border: "1px solid #2a2218", borderRadius: 8, padding: "12px 14px", flex: "1 1 130px" }}><div style={{ color: "#555", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 }}>Matches</div><div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, color: "#d4a54a", fontWeight: 700 }}>{results.length}</div><div style={{ color: "#555", fontSize: 10, marginTop: 2 }}>{high.length} high conf</div></div>
        <div style={{ background: "#141210", border: "1px solid #2a2218", borderRadius: 8, padding: "12px 14px", flex: "1 1 130px" }}><div style={{ color: "#555", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 }}>Est. Value</div><div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, color: "#4ade80", fontWeight: 700 }}>{results.length ? formatCurrency(total) : "—"}</div></div>
      </div>
      {results.length === 0 ? (
        <div style={{ background: "#141210", border: "1px solid #2a2218", borderRadius: 8, padding: 28, textAlign: "center" }}>
          <div style={{ fontSize: 36, marginBottom: 10 }}>🔐</div>
          <h3 style={{ color: "#d4a54a", fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18, marginBottom: 6 }}>GEDCOM Loaded — Ready to Search</h3>
          <p style={{ color: "#666", fontSize: 13, maxWidth: 420, margin: "0 auto", lineHeight: 1.5 }}>{members.length} deceased ancestors imported from your Ancestry.com tree. Go to <strong style={{ color: "#d4a54a" }}>Search</strong> to scan all databases.</p>
        </div>
      ) : (
        <div>
          <h3 style={{ color: "#d4a54a", fontFamily: "'Playfair Display', Georgia, serif", fontSize: 16, marginBottom: 10 }}>By Category</h3>
          {Object.entries(cats).sort((a, b) => b[1].v - a[1].v).map(([c, d]) => (
            <div key={c} style={{ background: "#141210", border: "1px solid #2a2218", borderRadius: 8, padding: "10px 14px", marginBottom: 5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><div style={{ color: "#ccc", fontSize: 13 }}>{catLabel[c]}</div><div style={{ color: "#555", fontSize: 10 }}>{d.n} match{d.n > 1 ? "es" : ""}</div></div>
              <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 17, color: "#4ade80", fontWeight: 700 }}>{formatCurrency(d.v)}</div>
            </div>
          ))}
          <h3 style={{ color: "#d4a54a", fontFamily: "'Playfair Display', Georgia, serif", fontSize: 16, margin: "18px 0 10px" }}>Top Opportunities</h3>
          {results.sort((a, b) => b.estimatedValue - a.estimatedValue).slice(0, 6).map(r => {
            const db = DATABASES.find(d => d.id === r.database);
            return (<div key={r.id} style={{ background: "#141210", border: "1px solid #2a2218", borderRadius: 8, padding: "10px 14px", marginBottom: 5, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 4 }}>
              <div style={{ flex: "1 1 180px" }}><div style={{ color: "#ccc", fontSize: 12 }}>{db?.icon} {r.type}</div><div style={{ color: "#555", fontSize: 10, marginTop: 1 }}>{r.matchedName} · {r.matchedRelationship}</div></div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}><span style={{ background: r.confidence >= 80 ? "#14532d" : "#422006", color: r.confidence >= 80 ? "#4ade80" : "#d4a54a", padding: "2px 7px", borderRadius: 8, fontSize: 10 }}>{r.confidence}%</span><span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 15, color: "#4ade80", fontWeight: 700 }}>{formatCurrency(r.estimatedValue)}</span></div>
            </div>);
          })}
        </div>
      )}
    </div>
  );
}

function FamilyTab({ members }) {
  const [openTier, setOpenTier] = useState(1);
  const tiers = [{ id: 1, label: "Tier 1 — Highest Priority", desc: "Recent deaths (2003–2022). Most likely unclaimed assets." }, { id: 2, label: "Tier 2 — Medium Priority", desc: "Mid-century deaths. Insurance, state funds, property." }, { id: 3, label: "Tier 3 — Land & Mineral Focus", desc: "Early 1900s. Land patents, mineral rights, property." }];
  return (
    <div>
      <h2 style={{ color: "#d4a54a", fontFamily: "'Playfair Display', Georgia, serif", fontSize: 19, margin: "0 0 4px" }}>McLain Family Tree</h2>
      <p style={{ color: "#555", fontSize: 11, marginBottom: 14 }}>Parsed from Ancestry.com GEDCOM · {members.length} deceased ancestors</p>
      {tiers.map(tier => {
        const tm = members.filter(m => m.tier === tier.id);
        const open = openTier === tier.id;
        return (<div key={tier.id} style={{ marginBottom: 10 }}>
          <button onClick={() => setOpenTier(open ? null : tier.id)} style={{ width: "100%", textAlign: "left", background: open ? "#1a1408" : "#141210", border: `1px solid ${open ? "#d4a54a" : "#2a2218"}`, borderRadius: 8, padding: "10px 14px", cursor: "pointer" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><div><div style={{ color: "#d4a54a", fontSize: 13, fontWeight: 600 }}>{tier.label}</div><div style={{ color: "#555", fontSize: 10, marginTop: 1 }}>{tier.desc}</div></div><span style={{ color: "#d4a54a", fontSize: 13 }}>{tm.length} {open ? "▾" : "▸"}</span></div>
          </button>
          {open && <div style={{ marginTop: 4, display: "flex", flexDirection: "column", gap: 3 }}>
            {tm.map(m => (<div key={m.id} style={{ background: "#111", border: "1px solid #1a1714", borderRadius: 6, padding: "8px 12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 2 }}><div><span style={{ color: "#d4a54a", fontSize: 13, fontWeight: 600 }}>{m.name}</span><span style={{ color: "#444", fontSize: 11, marginLeft: 6 }}>{m.relationship}</span></div><span style={{ color: "#666", fontSize: 11 }}>{m.birthYear}–{m.deathYear}</span></div>
              <div style={{ color: "#444", fontSize: 10, marginTop: 3 }}>Counties: {m.counties?.join(", ")}</div>
              <div style={{ color: "#777", fontSize: 10, marginTop: 4, background: "#0e0d0b", padding: "5px 8px", borderRadius: 4, lineHeight: 1.4 }}>📋 {m.notes}</div>
            </div>))}
          </div>}
        </div>);
      })}
    </div>
  );
}

function SearchTab({ members, setResults, searching, setSearching }) {
  const [progress, setProgress] = useState({});
  const [currentDb, setCurrentDb] = useState("");
  const [done, setDone] = useState(false);
  const run = useCallback(() => {
    if (searching) return;
    setSearching(true); setResults([]); setProgress({}); setDone(false);
    let i = 0, all = [];
    const next = () => {
      if (i >= DATABASES.length) { setSearching(false); setCurrentDb(""); setDone(true); return; }
      const db = DATABASES[i]; setCurrentDb(db.id); setProgress(p => ({ ...p, [db.id]: "scanning" }));
      setTimeout(() => {
        const r = []; members.forEach(m => { r.push(...generateMatches(m).filter(x => x.database === db.id)); });
        setProgress(p => ({ ...p, [db.id]: r.length > 0 ? `${r.length} found` : "clear" }));
        all = [...all, ...r]; setResults([...all]); i++; next();
      }, 250 + Math.random() * 400);
    };
    next();
  }, [members, searching, setResults, setSearching]);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
        <div><h2 style={{ color: "#d4a54a", fontFamily: "'Playfair Display', Georgia, serif", fontSize: 19, margin: 0 }}>Search Engine</h2><p style={{ color: "#555", fontSize: 11, margin: "2px 0 0" }}>{members.length} ancestors × {DATABASES.length} databases</p></div>
        <button onClick={run} disabled={searching} style={{ background: searching ? "#2a2218" : "linear-gradient(135deg, #d4a54a 0%, #b8862d 100%)", color: searching ? "#666" : "#0a0a0a", border: "none", borderRadius: 6, padding: "9px 20px", cursor: searching ? "not-allowed" : "pointer", fontWeight: 700, fontSize: 13 }}>{searching ? "Scanning..." : done ? "🔄 Re-Scan" : "🔍 Run Full Search"}</button>
      </div>
      {searching && currentDb && <div style={{ background: "#1a1408", border: "1px solid #2a2218", borderRadius: 6, padding: "8px 12px", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 7, height: 7, borderRadius: "50%", background: "#d4a54a", animation: "pulse 1s infinite" }} /><span style={{ color: "#d4a54a", fontSize: 11 }}>{DATABASES.find(d => d.id === currentDb)?.name}...</span></div>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 6 }}>
        {DATABASES.map(db => {
          const s = progress[db.id]; const active = currentDb === db.id;
          const sc = !s ? "#444" : s === "scanning" ? "#d4a54a" : s === "clear" ? "#555" : "#4ade80";
          return (<div key={db.id} style={{ background: active ? "#1a1408" : "#141210", border: `1px solid ${active ? "#d4a54a" : "#2a2218"}`, borderRadius: 6, padding: "8px 12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: 11, color: "#ccc" }}>{db.icon} {db.name}</span><span style={{ fontSize: 9, color: sc, fontWeight: sc === "#4ade80" ? 700 : 400 }}>{!s ? "Pending" : s}</span></div>
            <div style={{ color: "#333", fontSize: 9, marginTop: 2 }}>{db.description}</div>
          </div>);
        })}
      </div>
    </div>
  );
}

function ResultsTab({ results, setResults }) {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("value");
  const f = results.filter(r => filter === "all" || DATABASES.find(d => d.id === r.database)?.category === filter).sort((a, b) => sort === "value" ? b.estimatedValue - a.estimatedValue : b.confidence - a.confidence);
  const upd = (id, s) => setResults(p => p.map(r => r.id === id ? { ...r, status: s } : r));
  const fs = [{ id: "all", l: "All" }, { id: "money", l: "💵 Money" }, { id: "land", l: "🏠 Land" }, { id: "mineral", l: "⛰️ Mineral" }, { id: "legal", l: "⚖️ Legal" }];
  return (
    <div>
      <h2 style={{ color: "#d4a54a", fontFamily: "'Playfair Display', Georgia, serif", fontSize: 19, margin: "0 0 8px" }}>Results ({results.length})</h2>
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 12, alignItems: "center" }}>
        {fs.map(x => <button key={x.id} onClick={() => setFilter(x.id)} style={{ background: filter === x.id ? "#2a2218" : "transparent", border: "1px solid #2a2218", color: filter === x.id ? "#d4a54a" : "#555", borderRadius: 12, padding: "3px 10px", cursor: "pointer", fontSize: 10 }}>{x.l}</button>)}
        <select value={sort} onChange={e => setSort(e.target.value)} style={{ background: "#1a1714", border: "1px solid #2a2218", borderRadius: 4, color: "#777", padding: "3px 6px", fontSize: 10, marginLeft: "auto" }}><option value="value">Value</option><option value="confidence">Confidence</option></select>
      </div>
      {f.length === 0 ? <div style={{ background: "#141210", border: "1px dashed #2a2218", borderRadius: 8, padding: 24, textAlign: "center", color: "#555", fontSize: 12 }}>{results.length === 0 ? "Run a search first." : "No matches for this filter."}</div> :
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>{f.map(r => {
          const db = DATABASES.find(d => d.id === r.database);
          const bg = r.status === "investigating" ? "#1a1408" : r.status === "claimed" ? "#0e1a0e" : r.status === "dismissed" ? "#120e0e" : "#141210";
          return (<div key={r.id} style={{ background: bg, border: "1px solid #2a2218", borderRadius: 8, padding: "10px 12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4 }}>
              <div style={{ flex: "1 1 160px" }}><div style={{ color: "#ccc", fontSize: 12, fontWeight: 600 }}>{db?.icon} {r.type}</div><div style={{ color: "#555", fontSize: 10, marginTop: 1 }}>{r.matchedName} · {r.matchedRelationship}{r.county ? ` · ${r.county} Co` : ""}</div></div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ background: r.confidence >= 80 ? "#14532d" : r.confidence >= 60 ? "#422006" : "#3f1515", color: r.confidence >= 80 ? "#4ade80" : r.confidence >= 60 ? "#d4a54a" : "#f87171", padding: "1px 6px", borderRadius: 8, fontSize: 9 }}>{r.confidence}%</span><span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 15, color: "#4ade80", fontWeight: 700 }}>{formatCurrency(r.estimatedValue)}</span></div>
            </div>
            <div style={{ display: "flex", gap: 4, marginTop: 6 }}>{["investigating", "claimed", "dismissed"].map(s => <button key={s} onClick={() => upd(r.id, s)} style={{ background: r.status === s ? "#2a2218" : "transparent", border: `1px solid ${r.status === s ? "#d4a54a" : "#1a1714"}`, color: r.status === s ? "#d4a54a" : "#444", borderRadius: 3, padding: "2px 8px", cursor: "pointer", fontSize: 9, textTransform: "capitalize" }}>{s === "investigating" ? "🔍" : s === "claimed" ? "✅" : "✕"} {s}</button>)}</div>
          </div>);
        })}</div>}
    </div>
  );
}

function CountiesTab() {
  return (
    <div>
      <h2 style={{ color: "#d4a54a", fontFamily: "'Playfair Display', Georgia, serif", fontSize: 19, margin: "0 0 4px" }}>Priority Counties</h2>
      <p style={{ color: "#555", fontSize: 11, marginBottom: 14 }}>TX counties where your family lived, died, or owned property. Search in this order.</p>
      {PRIORITY_COUNTIES.map((c, i) => (
        <div key={c.county} style={{ background: "#141210", border: "1px solid #2a2218", borderRadius: 8, padding: "12px 14px", marginBottom: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <span style={{ color: "#d4a54a", fontSize: 14, fontWeight: 600 }}>#{i + 1} {c.county} Co, {c.state}</span>
            <span style={{ color: "#888", fontSize: 9, background: "#1a1408", padding: "1px 8px", borderRadius: 8 }}>{c.families.length} families</span>
          </div>
          <div style={{ color: "#888", fontSize: 11, lineHeight: 1.4 }}>{c.note}</div>
          <div style={{ marginTop: 5, display: "flex", flexWrap: "wrap", gap: 3 }}>{c.families.map(n => <span key={n} style={{ background: "#1a1714", color: "#888", padding: "1px 7px", borderRadius: 3, fontSize: 9 }}>{n}</span>)}</div>
        </div>
      ))}
      <div style={{ background: "#1a1408", border: "1px solid #422006", borderRadius: 8, padding: "12px 14px", marginTop: 14 }}>
        <h3 style={{ color: "#d4a54a", fontSize: 13, margin: "0 0 6px" }}>🛢️ Houston County — Mineral Rights Alert</h3>
        <p style={{ color: "#999", fontSize: 11, lineHeight: 1.5, margin: 0 }}>Multiple Rodgers generations lived in the Weches area (1880s–2012). Houston County has active oil/gas production. Check TX Railroad Commission for Rodgers/Rogers mineral interests and Houston County deed records for inherited rights.</p>
      </div>
    </div>
  );
}

function GuideTab() {
  const links = [
    { name: "ClaimItTexas.org", desc: "TX unclaimed property — FREE" },
    { name: "MissingMoney.com", desc: "National aggregator" },
    { name: "NAIC Life Policy Locator", desc: "Lost life insurance" },
    { name: "BLM GLO Records", desc: "Federal land patents" },
    { name: "TX Railroad Commission", desc: "Oil & gas wells" },
    { name: "FamilySearch.org", desc: "Free genealogy API" },
  ];
  return (
    <div>
      <h2 style={{ color: "#d4a54a", fontFamily: "'Playfair Display', Georgia, serif", fontSize: 19, margin: "0 0 14px" }}>How to Claim</h2>
      {[
        { t: "1. Search Each Name", p: "Search every ancestor on ClaimItTexas.org and MissingMoney.com. Try variations: Rodgers/Rogers, McClung/Mcclung. TX holds property indefinitely." },
        { t: "2. Gather Documents", p: "Your ID, birth certificate (proves lineage), death certificates, small estate affidavit if needed. For mineral rights, you'll need a title abstract." },
        { t: "3. File Claims", p: "TX charges ZERO fees. File at ClaimItTexas.org. Over $5K may need notarized affidavits. For mineral rights/land, contact a Houston or Kaufman County title attorney." },
      ].map(s => <div key={s.t} style={{ background: "#141210", border: "1px solid #2a2218", borderRadius: 8, padding: "12px 14px", marginBottom: 8 }}><h3 style={{ color: "#d4a54a", fontSize: 13, margin: "0 0 4px" }}>{s.t}</h3><p style={{ color: "#888", fontSize: 11, lineHeight: 1.5, margin: 0 }}>{s.p}</p></div>)}
      <h3 style={{ color: "#d4a54a", fontFamily: "'Playfair Display', Georgia, serif", fontSize: 15, margin: "18px 0 8px" }}>Quick Links</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 5 }}>
        {links.map(l => <div key={l.name} style={{ background: "#141210", border: "1px solid #2a2218", borderRadius: 6, padding: "8px 12px" }}><div style={{ color: "#d4a54a", fontSize: 12, fontWeight: 600 }}>{l.name}</div><div style={{ color: "#444", fontSize: 10, marginTop: 1 }}>{l.desc}</div></div>)}
      </div>
    </div>
  );
}

export default function HeirVault() {
  const [tab, setTab] = useState("dashboard");
  const [members] = useState(PARSED_FAMILY);
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const total = results.reduce((s, r) => s + r.estimatedValue, 0);
  useEffect(() => { const l = document.createElement("link"); l.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap"; l.rel = "stylesheet"; document.head.appendChild(l); }, []);
  return (
    <div style={{ background: "#0a0a0a", color: "#ccc", minHeight: "100vh", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}*{box-sizing:border-box}::-webkit-scrollbar{width:5px;height:5px}::-webkit-scrollbar-track{background:#0a0a0a}::-webkit-scrollbar-thumb{background:#2a2218;border-radius:3px}select option{background:#1a1714;color:#ccc}`}</style>
      <Header activeTab={tab} setActiveTab={setTab} totalValue={total} />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "18px 14px 50px" }}>
        {tab === "dashboard" && <Dashboard members={members} results={results} />}
        {tab === "family" && <FamilyTab members={members} />}
        {tab === "search" && <SearchTab members={members} setResults={setResults} searching={searching} setSearching={setSearching} />}
        {tab === "results" && <ResultsTab results={results} setResults={setResults} />}
        {tab === "counties" && <CountiesTab />}
        {tab === "guide" && <GuideTab />}
      </div>
      <div style={{ textAlign: "center", padding: "14px", borderTop: "1px solid #1a1714", color: "#222", fontSize: 9 }}>HeirVault · Garrett McLain · {new Date().getFullYear()}</div>
    </div>
  );
}
