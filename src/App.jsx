import { useState } from "react";

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */
const NAV = [
  { group: "Executive" },
  { id: "overview", n: "01", title: "Overview", sub: "The proposition in one screen" },
  { group: "The Case" },
  { id: "opportunity", n: "02", title: "The Opportunity", sub: "Peru water security, post-NIWS" },
  { id: "framework", n: "03", title: "Accounting Engine", sub: "SEEA-EA for water security" },
  { id: "bond", n: "04", title: "Resilience Bond Layer", sub: "Accounts into bankable risk transfer" },
  { group: "The Build" },
  { id: "modules", n: "05", title: "Module Map", sub: "Ten workspaces, adapted" },
  { id: "finance", n: "06", title: "Finance Mechanisms", sub: "Peru's toolkit, mapped to features" },
  { id: "value", n: "07", title: "Value Proposition", sub: "Public and private stakeholders" },
  { group: "Action" },
  { id: "pilot", n: "08", title: "Pilot Pathway", sub: "From concept to live console" },
  { id: "reply", n: "09", title: "Draft Reply", sub: "Response to Forest Trends" },
];

/* ------------------------------------------------------------------ */
/* Reusable bits                                                       */
/* ------------------------------------------------------------------ */
function Kpi({ label, value, note, tone }) {
  return (
    <div className="kpi">
      <span className="mini-label">{label}</span>
      <strong style={tone ? { color: `var(--${tone})` } : undefined}>{value}</strong>
      <span>{note}</span>
    </div>
  );
}

function Card({ label, title, badge, badgeTone, children }) {
  return (
    <div className="card">
      <div className="card-head">
        <div>
          {label && <span className="mini-label">{label}</span>}
          {title && <h4>{title}</h4>}
        </div>
        {badge && <span className={`badge ${badgeTone || ""}`}>{badge}</span>}
      </div>
      {children}
    </div>
  );
}

function Table({ head, rows }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */
function Overview() {
  return (
    <div className="section">
      <div className="hero">
        <span className="eyebrow">Concept brief · Forest Trends — Peru Water Initiative</span>
        <h3>A water-security resilience console for Peru's watersheds</h3>
        <p>
          The Koksilah Natural Capital Studio proved a workflow: take the UN System of
          Environmental-Economic Accounting — Ecosystem Accounting (SEEA-EA), make it map-first and
          scenario-driven, and use it to turn the case for nature-based solutions into something an
          investor can underwrite. This brief adapts that same engine to Peru — pricing how
          investments in natural infrastructure reduce water risk, and structuring the result so
          public and private capital can act on it.
        </p>
        <div className="chip-row">
          <span className="chip">SEEA-EA aligned</span>
          <span className="chip">Five watersheds</span>
          <span className="chip">Resilience finance</span>
          <span className="chip">MERESE-ready</span>
          <span className="chip">Blended capital</span>
        </div>
      </div>

      <div className="cards-4">
        <Kpi label="Target" value="5" note="Priority watersheds across Peru's coastal, Andean, and Amazon regions." />
        <Kpi label="Core question" value="Risk ↓" note="How much water-related risk does each NbS dollar actually retire?" tone="accent" />
        <Kpi label="Output" value="Bankable" note="Service accounts that map directly to payers and instruments." tone="moss" />
        <Kpi label="Status" value="Concept" note="Working architecture, ready to scope against a real watershed." tone="gold" />
      </div>

      <Card
        label="Operational concept"
        title="From pilot report to live watershed accounting"
        badge="What this is"
      >
        <div className="prose">
          <p>
            Forest Trends already mobilized a portfolio of natural-infrastructure investments in
            Peru and built more than thirty tools to support it. What a console like this adds is a
            single surface that connects the <strong>biophysical evidence</strong> (extent,
            condition, hydrologic service flows) to the <strong>economic story</strong> (who
            benefits, what risk is avoided, what it is worth) and then to the{" "}
            <strong>finance</strong> (which mechanism converts that value into a funded
            intervention). Each workspace is one accounting step or operational function, with
            spatial layers, ledger tables, service models, valuation pathways, and an evidence
            trail linked together.
          </p>
          <p>
            The pitch to a utility, a regional government, or a corporate water user is no longer "trust
            us, nature helps." It is: <strong>here is the avoided cost, here is the residual risk,
            here is the instrument, and here is the audit trail behind every number.</strong>
          </p>
        </div>
      </Card>

      <div className="cards-3">
        <Card label="Why now" title="The window" badge="Context" badgeTone="gold">
          <p className="muted">
            USAID-funded NIWS closed in February 2025. The policy scaffolding it helped build —
            MERESE tariffs, Works for Taxes, a portfolio of shovel-ready projects — remains, but the
            connective tooling and the case-making layer now need a durable home.
          </p>
        </Card>
        <Card label="Why this" title="The transfer" badge="Method" badgeTone="moss">
          <p className="muted">
            The Koksilah build is watershed-agnostic by design. The accounting steps, the
            scenario engine, the beneficiary-to-payer logic, and the assurance trail all move to a
            Peruvian basin with localized data and reference conditions.
          </p>
        </Card>
        <Card label="Why it lands" title="The hook" badge="Value" badgeTone="danger">
          <p className="muted">
            Resilience is abstract until it is priced. A resilience-bond framing puts a number on
            avoided losses and routes the savings back into the watershed — the exact "value
            proposition that facilitates investment decisions" the initiative is asking for.
          </p>
        </Card>
      </div>
    </div>
  );
}

function Opportunity() {
  return (
    <div className="section">
      <div>
        <h5 className="section-title">The opportunity in Peru</h5>
        <p className="lede">
          Forest Trends' Peru Water Initiative mobilizes investment in nature-based solutions to
          strengthen water security and climate resilience across five priority watersheds spanning
          the coast, the Andes, and the Amazon. It works through a wide spread of financial
          mechanisms — and that spread is exactly what makes a shared accounting-and-finance console
          valuable.
        </p>
      </div>

      <div className="cards-4">
        <Kpi label="Mobilized (NIWS)" value="$370M+" note="Portfolio of natural-infrastructure investments developed; ~$39M already mobilized." />
        <Kpi label="Communities" value="240+" note="Engaged across 14 Peruvian regions during the NIWS program." />
        <Kpi label="MERESE funds" value="~S/19M" note="Mobilized via registered ecosystem-services retribution agreements by 2024." tone="accent" />
        <Kpi label="Beneficiaries" value="12M" note="People reached by registered MERESE watershed agreements." tone="moss" />
      </div>

      <Card label="The problem to solve" title="Risk is real; the case for nature is hard to bank">
        <div className="prose">
          <p>
            Peru has lost more than half its glaciers in fifty years. States of emergency for
            drought, fire, flood, and landslide are now routine, costing billions and disrupting the
            water supply behind mining, agriculture, and cities. The ecological logic of protecting
            forests, wetlands, and high-Andean grasslands is well established. The hard part has
            always been the same three gaps Forest Trends names directly:{" "}
            <strong>shovel-ready projects, knowledge and tools, and the means to deploy investment
            durably.</strong>
          </p>
          <p>
            A console does not fix the pipeline by itself, but it attacks the second and third gaps
            head-on: it standardizes the evidence so projects are comparable, and it makes the
            value proposition legible enough that a payer can commit.
          </p>
        </div>
      </Card>

      <Card label="What the initiative already uses" title="A finance toolkit in search of a shared evidence layer">
        <Table
          head={["Mechanism", "Who deploys it", "What the console adds"]}
          rows={[
            ["Public budgets", "National, regional, local government", "Avoided-cost and resilience evidence to justify allocations"],
            ["Works for Taxes (Obras por Impuestos)", "Corporations offsetting tax against public works", "A defensible natural-infrastructure project to nominate, with monitored outcomes"],
            ["MERESE (ecosystem-services retribution)", "Water utilities (EPS) via SUNASS-approved tariffs", "Hydrologic attribution and the service ledger that backs the tariff"],
            ["International / climate funds", "Donors, GCF-type vehicles, philanthropy", "A SEEA-aligned, auditable results chain for reporting"],
            ["Public-private partnerships", "Government + private co-investors", "Shared scenario and benefit accounting both sides can trust"],
            ["Corporate water replenishment", "Companies with water-stewardship targets", "Volumetric replenishment claims tied to a measured service flow"],
            ["Blended finance", "Mixed concessional + commercial capital", "A common risk-and-return frame, including resilience-bond structuring"],
          ]}
        />
      </Card>

      <div className="callout">
        <strong>The unifying need.</strong> Every one of these mechanisms depends on the same
        underlying questions — what is the ecosystem, what condition is it in, what service does it
        provide, who relies on that service, and what is it worth? Today each mechanism answers
        those questions separately. The console answers them once, in a SEEA-EA ledger, and lets
        every mechanism draw from it.
      </div>
    </div>
  );
}

function Framework() {
  const steps = [
    { n: "1", t: "Spatial framework", d: "Accounting area, basin units, ecosystem functional groups, service-providing and benefiting areas." },
    { n: "2", t: "Extent account", d: "Opening and closing area of each ecosystem type; conversions tracked by period." },
    { n: "3", t: "Condition account", d: "Reference-scaled indicators — páramo integrity, riparian buffers, water chemistry, glacial-fed flow." },
    { n: "4", t: "Service flows", d: "Physical then monetary supply-and-use: water yield, regulation, sediment, carbon." },
    { n: "5", t: "Asset account", d: "NPV of future service flows; degradation, enhancement, revaluation rolled forward." },
  ];
  return (
    <div className="section">
      <div>
        <h5 className="section-title">The accounting engine</h5>
        <p className="lede">
          The console is built on the six SEEA-EA steps — the same UN standard the Koksilah studio
          implements. For Peru, the indicators, ecosystem types, and service lines are re-specified
          for high-Andean grasslands (jalca / puna), cloud forest, wetlands (bofedales), and the
          pre-Incan infiltration systems (amunas) that the literature already credits with real
          water-security value.
        </p>
      </div>

      <div className="flow">
        {steps.map((s) => (
          <div className="flow-step" key={s.n}>
            <div className="num">{s.n}</div>
            <h6>{s.t}</h6>
            <p>{s.d}</p>
          </div>
        ))}
      </div>

      <div className="cards-2">
        <Card label="What changes for Peru" title="Re-specified, not rebuilt" badge="Localization">
          <ul className="list">
            <li><strong>Ecosystem types:</strong> páramo/jalca grassland, Polylepis and cloud forest, bofedal wetlands, dry-forest and Amazon transitions.</li>
            <li><strong>Condition indicators:</strong> infiltration capacity, dry-season baseflow, sediment load, glacial-melt dependence, grazing pressure.</li>
            <li><strong>Service lines:</strong> dry-season water yield, flood and landslide regulation, sediment control for reservoirs and intakes, carbon co-benefit.</li>
            <li><strong>Beneficiaries:</strong> EPS utilities (e.g. SEDAPAL), irrigators, hydropower, mining operations, downstream cities.</li>
          </ul>
        </Card>
        <Card label="Why SEEA-EA specifically" title="A standard payers already accept" badge="Credibility" badgeTone="moss">
          <div className="prose">
            <p>
              SEEA-EA is a UN statistical standard, not a bespoke model. That matters when a
              regulator approves a MERESE tariff, when a corporate buyer wants a defensible
              replenishment claim, or when a development bank needs reporting that survives audit.
            </p>
            <p>
              The console keeps physical and monetary accounts separate and balanced (supply equals
              use), records value at exchange value using a defensible method hierarchy, and carries
              an explicit assumptions register — so every headline number is traceable.
            </p>
          </div>
        </Card>
      </div>

      <Card label="Service-to-value hierarchy" title="Defensible valuation, strongest evidence first">
        <Table
          head={["Method tier", "Application in a Peruvian basin", "Typical strength"]}
          rows={[
            ["Directly observable prices", "Carbon credits where verified units exist", "Strong"],
            ["Prices from similar markets", "Comparable water-tariff or land-value benchmarks", "Targeted"],
            ["Embodied / productivity", "Effect of reliable water on irrigated agriculture and hydropower output", "Selective"],
            ["Revealed expenditure", "Actual spend on treatment, hauling, or dredging avoided", "Limited"],
            ["Expected expenditure", "Avoided damage and replacement cost for flood, landslide, and supply risk", "Primary"],
          ]}
        />
      </Card>
    </div>
  );
}

function Bond() {
  return (
    <div className="section">
      <div>
        <h5 className="section-title">The resilience bond layer</h5>
        <p className="lede">
          This is the piece that turns an accounting tool into an investment tool. A resilience bond
          is a variation on a catastrophe bond: it explicitly models how a resilience project
          changes expected losses, and converts that reduction into a "resilience rebate" — a
          discount that is redirected to fund the project itself. The console's job is to produce the
          avoided-loss evidence that makes the rebate calculable.
        </p>
      </div>

      <div className="flow">
        {[
          { n: "1", t: "Baseline risk", d: "Expected annual loss from flood, drought, sediment, and supply failure with no intervention." },
          { n: "2", t: "NbS scenario", d: "Model how restoration / protection shifts ecosystem condition and service flows." },
          { n: "3", t: "Avoided loss", d: "Difference in expected loss, with and without the resilience project, by peril." },
          { n: "4", t: "Rebate", d: "Reduced expected loss lowers risk-transfer cost; the saving becomes a funding stream." },
          { n: "5", t: "Reinvest", d: "Rebate flows back to the sponsor to finance the watershed intervention." },
        ].map((s) => (
          <div className="flow-step" key={s.n}>
            <div className="num">{s.n}</div>
            <h6>{s.t}</h6>
            <p>{s.d}</p>
          </div>
        ))}
      </div>

      <div className="cards-2">
        <Card label="Where the console fits" title="It produces the underwriting evidence" badge="Mechanism">
          <div className="prose">
            <p>
              The hard input to any resilience bond is a credible, peril-specific{" "}
              <strong>avoided-loss curve</strong>: how much does this hectare of restored páramo or
              this reforested headwater actually reduce expected damage downstream? That is precisely
              what the scenario and monetary-flow accounts compute — physical service deltas, exposure
              of named beneficiaries, and avoided-cost valuation, all spatially explicit.
            </p>
            <p>
              The sponsor is typically a public entity — a regional government, a utility, or a
              national water authority. The rebate it earns by reducing modeled risk becomes a
              durable, non-grant funding source for the very interventions the SEEA accounts
              describe.
            </p>
          </div>
        </Card>
        <Card label="Honest framing" title="Where it fits, and where it doesn't" badge="Caveats" badgeTone="danger">
          <ul className="list">
            <li>Resilience bonds suit <strong>large, insurable, catastrophe-exposed</strong> portfolios — a city water system, a hydropower cascade, a mining water supply.</li>
            <li>They need a <strong>risk modeller and a reinsurance counterparty</strong>; the console supplies evidence, not the placement.</li>
            <li>For smaller or slower-onset risks, <strong>MERESE tariffs, blended funds, and Works for Taxes</strong> remain the better-fit instruments — and the same accounts feed them.</li>
            <li>The concept is proven but still early in practice; positioning it as <strong>one instrument among several</strong> is more credible than leading with it alone.</li>
          </ul>
        </Card>
      </div>

      <div className="callout">
        <strong>The single-sentence version.</strong> The console measures how much water risk a
        nature-based investment retires, prices the avoided loss, and hands that number to whichever
        instrument can act on it — a resilience-bond rebate for catastrophe-exposed systems, a
        MERESE tariff for utilities, a replenishment claim for corporates, or a blended fund for the
        rest.
      </div>
    </div>
  );
}

function Modules() {
  const mods = [
    { n: "01", ks: "Executive", t: "Overview", d: "Portfolio summary across watersheds: mobilized capital, risk retired, service value, pipeline status." },
    { n: "02", ks: "Step 1", t: "Spatial Framework", d: "Accounting area, basin units, ecosystem functional groups, service-providing and benefiting areas for the basin." },
    { n: "03", ks: "Step 2", t: "Extent Account", d: "Opening and closing area of páramo, wetland, forest, and degraded land; conversions by period." },
    { n: "04", ks: "Step 3", t: "Condition Account", d: "Reference-scaled indicators of infiltration, baseflow, water chemistry, and landscape integrity." },
    { n: "05", ks: "Step 4a", t: "Physical Service Flows", d: "Supply and use of water yield, regulation, sediment control, and carbon in physical units." },
    { n: "06", ks: "Step 4b", t: "Monetary Service Flows", d: "Exchange-value translation with an explicit method hierarchy and sensitivity bands." },
    { n: "07", ks: "Step 5", t: "Monetary Asset Account", d: "NPV of ecosystem assets; degradation, enhancement, conversion, and revaluation rolled forward." },
    { n: "08", ks: "Operations", t: "Scenarios & Interventions", d: "Compare baseline, protection, restoration, and grey-infrastructure alternatives — and derive avoided-loss curves." },
    { n: "09", ks: "Operations", t: "Beneficiaries & Finance", d: "Map users to payers: utilities, irrigators, hydropower, mining, cities — to MERESE, PPP, bond, and replenishment pathways." },
    { n: "10", ks: "Operations", t: "Monitoring & Assurance", d: "Data lineage, QA/QC, evidence register, and an audit trail behind every published figure." },
  ];
  return (
    <div className="section">
      <div>
        <h5 className="section-title">Module map</h5>
        <p className="lede">
          The ten Koksilah workspaces transfer one-to-one. Modules 02–07 are the SEEA-EA accounting
          backbone; 08–10 are where the tool becomes operational — scenario comparison that yields
          avoided-loss evidence, a beneficiary-to-finance bridge widened to Peru's full mechanism
          set, and an assurance trail built for regulators and auditors.
        </p>
      </div>
      <div className="cards-2">
        {mods.map((m) => (
          <div className="module" key={m.n}>
            <div className="mnum">{m.n}</div>
            <div>
              <span className="ks">{m.ks}</span>
              <h6>{m.t}</h6>
              <p>{m.d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Finance() {
  const MECH = {
    merese: {
      name: "MERESE tariff",
      badge: "Utility-led",
      tone: "accent",
      payer: "Water utilities (EPS) via SUNASS-approved tariff component",
      needs: "Hydrologic attribution, avoided-treatment cost, governance mandate",
      feature: "Physical + monetary water-service ledger; beneficiary register; assurance trail for the regulator",
      fit: 92,
      example: "SEDAPAL's Milloc micro-watershed restoration, funded through a MERESE line on water bills.",
    },
    works: {
      name: "Works for Taxes",
      badge: "Corporate-public",
      tone: "gold",
      payer: "Corporations offsetting tax liability against public works",
      needs: "A defensible, monitored natural-infrastructure project to nominate",
      feature: "Scenario module to scope the intervention; monitoring module to evidence delivery",
      fit: 74,
      example: "A mining or beverage company financing headwater restoration as a public work.",
    },
    bond: {
      name: "Resilience bond",
      badge: "Risk transfer",
      tone: "danger",
      payer: "Capital markets + reinsurer; sponsored by a public water entity",
      needs: "Peril-specific avoided-loss curves and exposure modelling",
      feature: "Scenario + monetary-flow accounts produce the avoided-loss evidence the rebate depends on",
      fit: 58,
      example: "A catastrophe-exposed city water system earning a rebate for modeled risk reduction.",
    },
    blended: {
      name: "Blended fund",
      badge: "Mixed capital",
      tone: "moss",
      payer: "Concessional + commercial co-investors, philanthropy, government",
      needs: "Shared risk-return frame and harmonized evidence across contributors",
      feature: "Common SEEA ledger every contributor can trust; portfolio overview across interventions",
      fit: 70,
      example: "A watershed resilience fund pooling utility, grant, and corporate capital.",
    },
    replenish: {
      name: "Corporate replenishment",
      badge: "Stewardship",
      tone: "accent",
      payer: "Companies with volumetric water-stewardship targets",
      needs: "A measured, additional volume of water returned to the basin",
      feature: "Physical service-flow account ties a replenishment claim to a verified water volume",
      fit: 80,
      example: "A bottler crediting restored dry-season yield against its replenishment commitment.",
    },
  };
  const [active, setActive] = useState("merese");
  const m = MECH[active];
  return (
    <div className="section">
      <div>
        <h5 className="section-title">Finance mechanisms, mapped to features</h5>
        <p className="lede">
          The initiative already works across public budgets, Works for Taxes, MERESE, international
          funds, PPPs, corporate replenishment, and blended finance. Each draws on the same SEEA
          accounts but needs a different slice. Select a mechanism to see what it requires and which
          part of the console serves it.
        </p>
      </div>

      <div className="toolbar">
        {Object.entries(MECH).map(([k, v]) => (
          <button
            key={k}
            className={`toggle ${active === k ? "active" : ""}`}
            onClick={() => setActive(k)}
          >
            <span className="swatch" /> {v.name}
          </button>
        ))}
      </div>

      <div className="two-col">
        <Card label="Mechanism" title={m.name} badge={m.badge} badgeTone={m.tone}>
          <div className="prose">
            <p><strong>Who pays:</strong> {m.payer}</p>
            <p><strong>Evidence it needs:</strong> {m.needs}</p>
            <p><strong>Console feature that serves it:</strong> {m.feature}</p>
            <p className="note">Illustrative example: {m.example}</p>
          </div>
        </Card>
        <Card label="Console fit" title="How well it maps">
          <span className="mini-label">Feature coverage (illustrative)</span>
          <div className="bar"><span style={{ width: `${m.fit}%` }} /></div>
          <p className="muted" style={{ marginTop: 12 }}>
            A rough read of how much of this mechanism's evidence burden the console can carry
            directly versus what still needs external structuring (placement, legal, counterparties).
          </p>
        </Card>
      </div>

      <Card label="At a glance" title="One ledger, many instruments">
        <Table
          head={["Mechanism", "Payer / sponsor", "Primary evidence the console supplies"]}
          rows={Object.values(MECH).map((v) => [<strong>{v.name}</strong>, v.payer, v.feature])}
        />
      </Card>
    </div>
  );
}

function Value() {
  return (
    <div className="section">
      <div>
        <h5 className="section-title">Value proposition</h5>
        <p className="lede">
          The statement from Forest Trends names the goal precisely: "demonstrate how investments in
          NbS contribute to reducing water-related risks and enhancing resilience for both public and
          private sector stakeholders … communicate the value proposition and facilitate investment
          decisions." Here is how the console does each.
        </p>
      </div>

      <div className="cards-2">
        <Card label="Public stakeholders" title="Government, utilities, regulators" badge="Public" badgeTone="accent">
          <ul className="list">
            <li><strong>Justify allocations:</strong> avoided-cost and resilience evidence to defend public budget lines and Works-for-Taxes nominations.</li>
            <li><strong>Back the tariff:</strong> the hydrologic attribution and service ledger a SUNASS-approved MERESE component needs.</li>
            <li><strong>Report credibly:</strong> a SEEA-aligned, auditable results chain for international funders and oversight bodies.</li>
            <li><strong>Sponsor risk transfer:</strong> the avoided-loss modelling a public entity needs to anchor a resilience bond.</li>
          </ul>
        </Card>
        <Card label="Private stakeholders" title="Corporates, investors, co-financiers" badge="Private" badgeTone="moss">
          <ul className="list">
            <li><strong>Defensible claims:</strong> volumetric replenishment tied to a measured service flow, not a narrative.</li>
            <li><strong>Comparable projects:</strong> a standard ledger that makes one watershed investment comparable to another.</li>
            <li><strong>Risk-return clarity:</strong> a shared frame for blended capital, including resilience-bond economics.</li>
            <li><strong>Stewardship targets:</strong> evidence that stands up in disclosure and assurance.</li>
          </ul>
        </Card>
      </div>

      <div className="cards-3">
        <Kpi label="Communicate" value="Map-first" note="Decision-makers see where value and risk concentrate, not a spreadsheet." tone="accent" />
        <Kpi label="Facilitate" value="Payer-linked" note="Every service flow resolves to a named beneficiary and a candidate instrument." tone="moss" />
        <Kpi label="Defend" value="Auditable" note="Every headline number traces to data, method, and sign-off." tone="gold" />
      </div>

      <div className="callout">
        <strong>The shift it enables.</strong> Today the case for natural infrastructure is made
        project by project, in bespoke reports. The console makes it a standing, comparable,
        auditable asset class — which is the precondition for moving from pilot-scale grants to
        repeatable investment.
      </div>
    </div>
  );
}

function Pilot() {
  return (
    <div className="section">
      <div>
        <h5 className="section-title">Pilot pathway</h5>
        <p className="lede">
          The lowest-risk path is to instantiate the console on a single Peruvian basin where
          Forest Trends already has data and relationships — proving the transfer before scaling to
          the full five-watershed portfolio.
        </p>
      </div>

      <Table
        head={["Phase", "Focus", "Output", "Indicative window"]}
        rows={[
          ["0 · Scope", "Pick one basin; inventory existing data, reference conditions, and beneficiaries", "Data-readiness map and module specification", "4–6 weeks"],
          ["1 · Accounts", "Stand up extent, condition, and physical service-flow accounts for the basin", "Working SEEA-EA ledger, map-first", "2–3 months"],
          ["2 · Value", "Monetary flows, asset account, and scenario comparison with avoided-loss curves", "Priced resilience case for 2–3 interventions", "2–3 months"],
          ["3 · Finance", "Beneficiary-to-payer mapping; test one instrument (MERESE or bond rebate)", "Partner-facing investment brief", "2 months"],
          ["4 · Scale", "Templatize and extend to remaining priority watersheds", "Multi-basin portfolio console", "Ongoing"],
        ]}
      />

      <div className="cards-3">
        <Card label="What's needed" title="Inputs" badge="Practical">
          <ul className="list">
            <li>One candidate basin with existing hydrologic and land-cover data.</li>
            <li>Reference-condition sets for the local ecosystem types.</li>
            <li>A named beneficiary willing to be the first payer test.</li>
          </ul>
        </Card>
        <Card label="What's reused" title="From Koksilah" badge="Leverage" badgeTone="moss">
          <ul className="list">
            <li>The full accounting and scenario architecture.</li>
            <li>The beneficiary-to-finance and assurance workspaces.</li>
            <li>The map-first interaction model and design system.</li>
          </ul>
        </Card>
        <Card label="What's new" title="For Peru" badge="Build" badgeTone="gold">
          <ul className="list">
            <li>Localized ecosystem types, indicators, and service lines.</li>
            <li>The resilience-bond avoided-loss module.</li>
            <li>The full Peruvian finance-mechanism bridge.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function Reply() {
  const text = `Hi [name],

Thank you — this is exactly the direction I was hoping you'd see in the Koksilah work. I agree there's strong potential to build a similar tool focused on water security, and I think the fit with the Peru Water Initiative is unusually clean.

The Koksilah application is a map-first console built on the UN SEEA Ecosystem Accounting standard. It runs the full accounting sequence — spatial framework, extent, condition, physical and monetary service flows, and the asset account — and then adds three operational workspaces: scenario comparison, a beneficiary-to-payer bridge, and an assurance trail behind every number. The whole point is to turn the case for nature-based solutions into something a payer can actually underwrite.

For Peru, almost all of that transfers directly. What changes is localization — re-specifying ecosystem types (páramo/jalca, bofedales, cloud forest), condition indicators (infiltration, dry-season baseflow, sediment), and service lines for your basins — plus widening the finance bridge to cover the full mechanism set you already work across: public budgets, Works for Taxes, MERESE tariffs, international funds, PPPs, corporate replenishment, and blended finance. Each of those mechanisms needs a different slice of the same SEEA ledger, which is precisely the efficiency a shared console provides.

On the resilience-bond idea specifically: I'd position it as one instrument among several rather than the headline. A resilience bond prices how much expected catastrophe loss a nature-based investment retires and routes the saving — the "resilience rebate" — back into the watershed. The console is well suited to producing the avoided-loss evidence that makes that calculable, and that same evidence feeds the more immediately bankable pathways like MERESE and replenishment. It's best framed as: measure the risk retired, price it, and hand the number to whichever instrument can act on it.

I've put together a short interactive concept brief that walks through the architecture, the module map, the finance-mechanism mapping, and a staged pilot pathway — built so it can be hosted and shared directly with your team and partners. The lowest-risk next step would be to instantiate it on a single basin where you already have data and relationships, prove the transfer, then templatize to the full five-watershed portfolio.

Happy to walk your team through it whenever suits.

Best,
Dan`;

  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="section">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div>
          <h5 className="section-title">Draft reply to Forest Trends</h5>
          <p className="lede" style={{ marginBottom: 0 }}>
            A ready-to-edit response that proposes the tool, frames the resilience bond honestly, and
            points to this brief as the artifact. Adjust the name and any specifics before sending.
          </p>
        </div>
        <button className="copy-btn" onClick={copy}>
          {copied ? "Copied ✓" : "Copy reply"}
        </button>
      </div>

      <div className="reply">
        {text.split("\n\n").map((para, i) => (
          <p key={i} className={para.startsWith("Best,") ? "sign" : undefined}>
            {para.split("\n").map((line, j) => (
              <span key={j}>
                {line}
                {j < para.split("\n").length - 1 && <br />}
              </span>
            ))}
          </p>
        ))}
      </div>

      <p className="note">
        Sources behind the framing: Forest Trends Peru Water Initiative (NIWS) program page; SUNASS /
        MINAM MERESE law and registry; Re:focus Partners RE.bound resilience-bond framework.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* App shell                                                           */
/* ------------------------------------------------------------------ */
const SECTIONS = {
  overview: Overview,
  opportunity: Opportunity,
  framework: Framework,
  bond: Bond,
  modules: Modules,
  finance: Finance,
  value: Value,
  pilot: Pilot,
  reply: Reply,
};

const TITLES = {
  overview: ["Overview", "The proposition in one screen"],
  opportunity: ["The Opportunity", "Peru water security, post-NIWS"],
  framework: ["Accounting Engine", "SEEA-EA for water security"],
  bond: ["Resilience Bond Layer", "Accounts into bankable risk transfer"],
  modules: ["Module Map", "Ten workspaces, adapted"],
  finance: ["Finance Mechanisms", "Peru's toolkit, mapped to features"],
  value: ["Value Proposition", "Public and private stakeholders"],
  pilot: ["Pilot Pathway", "From concept to a live console"],
  reply: ["Draft Reply", "Response to Forest Trends"],
};

export default function App() {
  const [active, setActive] = useState("overview");
  const Section = SECTIONS[active];
  const [t1, t2] = TITLES[active];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="eyebrow">Water Security · Peru</div>
          <h1>Resilience Console</h1>
          <p>
            Concept brief adapting the Koksilah SEEA-EA natural-capital studio to nature-based water
            security and resilience finance across Peru's watersheds.
          </p>
        </div>

        <div className="status-box">
          <strong>Concept brief</strong>
          <span>Prepared for Forest Trends — Peru Water Initiative.</span>
          <span>Built on the SEEA-EA accounting framework.</span>
        </div>

        <nav className="nav">
          {NAV.map((item, i) =>
            item.group ? (
              <div className="nav-group-title" key={`g-${i}`}>
                {item.group}
              </div>
            ) : (
              <button
                key={item.id}
                className={`nav-btn ${active === item.id ? "active" : ""}`}
                onClick={() => setActive(item.id)}
              >
                <span className="icon">{item.n}</span>
                <span className="label">
                  {item.title}
                  <small>{item.sub}</small>
                </span>
              </button>
            )
          )}
        </nav>

        <div className="sidebar-foot">
          Prototype concept · O'Brien Sustainability Services Inc. · For discussion, not a financial
          or legal recommendation.
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div className="topbar-left">
            <h2>{t1}</h2>
            <p>{t2}</p>
          </div>
          <div className="topbar-actions">
            <span className="pill">
              <span className="dot" /> Concept · Pilot-ready
            </span>
          </div>
        </div>
        <Section />
      </main>
    </div>
  );
}
