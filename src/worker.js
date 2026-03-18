const FALLBACK_WUJU_API_KEY = "sk-NYzHkC8j8Z4YBAqWaDj0LJJD0SmfySzWSHBsHUcXF7WXgwaF";

const APP_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Solar Proposal Console</title>
    <style>
      :root {
        --bg: #f4f9f3;
        --panel: rgba(255,255,255,.84);
        --ink: #143124;
        --muted: #567061;
        --line: rgba(20,49,36,.1);
        --brand: #2b9b59;
        --brand-2: #f1a93d;
        --shadow: 0 24px 70px rgba(28,62,44,.12);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        color: var(--ink);
        font-family: "Helvetica Neue", Arial, sans-serif;
        background:
          radial-gradient(circle at 12% 12%, rgba(43,155,89,.16), transparent 25%),
          radial-gradient(circle at 88% 14%, rgba(241,169,61,.16), transparent 22%),
          linear-gradient(180deg, #fbfdf8, var(--bg));
      }
      .page { width: min(1380px, calc(100vw - 28px)); margin: 0 auto; padding: 24px 0 56px; }
      .hero, .panel, .card {
        background: var(--panel);
        border: 1px solid var(--line);
        box-shadow: var(--shadow);
        backdrop-filter: blur(14px);
      }
      .hero { border-radius: 30px; padding: 28px; }
      .panel, .card { border-radius: 24px; padding: 20px; }
      .topbar, .row, .split { display: flex; gap: 14px; flex-wrap: wrap; align-items: center; justify-content: space-between; }
      .brand { text-transform: uppercase; letter-spacing: .18em; font-size: .8rem; color: var(--brand); }
      .chip {
        display: inline-flex;
        gap: 8px;
        align-items: center;
        padding: 8px 12px;
        border-radius: 999px;
        background: rgba(43,155,89,.12);
        color: var(--brand);
        font-size: .86rem;
      }
      .hero-grid { display: grid; grid-template-columns: 1.08fr .92fr; gap: 24px; margin-top: 18px; align-items: end; }
      h1 { margin: 12px 0; font-size: clamp(3rem, 5vw, 5rem); line-height: .92; letter-spacing: -.05em; max-width: 10ch; }
      h2, h3, h4 { margin-top: 0; }
      .lead, .sub, .mini { color: var(--muted); line-height: 1.66; }
      .hero-list, .overview, .triple { display: grid; gap: 12px; }
      .hero-list, .overview { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .triple { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .hero-item, .metric {
        padding: 14px;
        border-radius: 18px;
        background: rgba(255,255,255,.55);
        border: 1px solid rgba(20,49,36,.08);
      }
      .hero-item strong, .metric span { display: block; }
      .metric strong { display: block; margin-top: 8px; font-size: 1.35rem; }
      .statbox {
        padding: 20px;
        border-radius: 22px;
        color: white;
        background: linear-gradient(180deg, rgba(20,49,36,.96), rgba(43,155,89,.9));
      }
      .statbox small { text-transform: uppercase; letter-spacing: .12em; color: rgba(255,255,255,.72); }
      .statbox strong { display: block; font-size: 2.6rem; margin: 10px 0; }
      .layout { display: grid; grid-template-columns: 420px minmax(0, 1fr); gap: 18px; margin-top: 20px; align-items: start; }
      form { display: grid; gap: 14px; }
      .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
      label { display: grid; gap: 8px; font-size: .94rem; }
      input, textarea, select {
        width: 100%;
        font: inherit;
        color: var(--ink);
        padding: 13px 14px;
        border-radius: 16px;
        border: 1px solid rgba(20,49,36,.12);
        background: rgba(255,255,255,.85);
      }
      textarea { min-height: 140px; resize: vertical; }
      button, .ghost {
        appearance: none;
        border: 0;
        border-radius: 999px;
        padding: 13px 18px;
        font: inherit;
        cursor: pointer;
      }
      button { background: var(--brand); color: white; }
      .ghost { background: rgba(241,169,61,.16); color: #995f00; }
      button[disabled] { opacity: .72; cursor: progress; }
      .results, .stack, .list { display: grid; gap: 16px; }
      .board { display: grid; grid-template-columns: 1.05fr .95fr; gap: 16px; }
      .pill {
        display: inline-flex;
        padding: 7px 10px;
        border-radius: 999px;
        background: rgba(43,155,89,.1);
        border: 1px solid rgba(43,155,89,.12);
        color: #1f6d40;
        font-size: .84rem;
      }
      .callout {
        padding: 14px;
        border-radius: 18px;
        background: rgba(43,155,89,.08);
        border: 1px solid rgba(43,155,89,.16);
      }
      .warn {
        padding: 14px;
        border-radius: 18px;
        background: rgba(241,169,61,.12);
        border: 1px solid rgba(241,169,61,.22);
      }
      .campaign {
        padding-top: 16px;
        margin-top: 16px;
        border-top: 1px solid rgba(20,49,36,.08);
      }
      .campaign:first-of-type { margin-top: 0; padding-top: 0; border-top: 0; }
      .ad-image {
        width: 100%;
        display: block;
        margin-top: 12px;
        border-radius: 18px;
        border: 1px solid rgba(20,49,36,.08);
      }
      .loading, .error { display: none; }
      .loading { color: var(--brand); }
      .error { color: #a52818; }
      @media (max-width: 1120px) {
        .hero-grid, .layout, .board, .hero-list, .overview, .grid-2, .triple { grid-template-columns: 1fr; }
        h1 { max-width: none; }
      }
    </style>
  </head>
  <body>
    <div class="page">
      <section class="hero">
        <div class="topbar">
          <div class="brand">Solar Proposal Console</div>
          <div class="chip">Bill story, system sizing, financing narrative, battery upsell, creative assets</div>
        </div>
        <div class="hero-grid">
          <div>
            <div class="chip">For residential solar reps, setters, closers, and roof-plus-solar teams</div>
            <h1>Turn a solar lead into a proposal story that closes.</h1>
            <p class="lead">This rework replaces the old promo generator with a solar sales console. It turns lead intake into an estimated system narrative, homeowner-fit framing, battery upsell logic, financing talk track, objection handling, follow-up scripts, and creative concepts that a real sales team can use.</p>
            <div class="hero-list">
              <div class="hero-item"><strong>Proposal framing</strong><span class="mini">Transforms utility bill and home fit into a clearer solar story.</span></div>
              <div class="hero-item"><strong>Sales enablement</strong><span class="mini">Outputs objection handling, call/SMS follow-up, and consultation structure.</span></div>
              <div class="hero-item"><strong>Media support</strong><span class="mini">Returns hero-image concepts and short video hooks for outreach and retargeting.</span></div>
            </div>
          </div>
          <div class="statbox">
            <small>Suggested Pricing</small>
            <strong>$900/mo</strong>
            <div class="mini" style="color:rgba(255,255,255,.82)">Per branch or territory, plus setup for brand voice, financing stack, utility-region templates, and CRM handoff.</div>
          </div>
        </div>
      </section>

      <section class="layout">
        <section class="panel">
          <h2>Build Solar Sales Pack</h2>
          <p class="sub">Enter this like a real consultation intake. The output is built for setter-to-closer workflow, not generic ad copy.</p>
          <form id="consoleForm">
            <div class="grid-2">
              <label>Company name<input name="companyName" placeholder="EverPeak Solar" required /></label>
              <label>Market<input name="market" placeholder="Phoenix, AZ" required /></label>
            </div>
            <div class="grid-2">
              <label>Average monthly bill<input name="monthlyBill" type="number" min="50" step="10" placeholder="240" required /></label>
              <label>Roof condition
                <select name="roofCondition">
                  <option>Good for solar now</option>
                  <option>Usable but aging</option>
                  <option>Needs roof + solar bundle</option>
                </select>
              </label>
            </div>
            <div class="grid-2">
              <label>Power priority
                <select name="powerPriority">
                  <option>Lower utility bills</option>
                  <option>Battery backup / outage resilience</option>
                  <option>Both savings and backup</option>
                </select>
              </label>
              <label>Financing position
                <select name="financing">
                  <option>Strong monthly payment story</option>
                  <option>Loan + cash options</option>
                  <option>Cash buyers mostly</option>
                </select>
              </label>
            </div>
            <div class="grid-2">
              <label>Homeowner intent
                <select name="intent">
                  <option>Warm lead, booked consult</option>
                  <option>Quote shopping</option>
                  <option>Curious but skeptical</option>
                </select>
              </label>
              <label>Battery offer
                <select name="batteryOffer">
                  <option>Available and strong margin</option>
                  <option>Available if needed</option>
                  <option>No battery focus</option>
                </select>
              </label>
            </div>
            <label>Optional roof / install image URL<input name="imageUrl" type="url" placeholder="https://..." /></label>
            <label>Business notes<textarea name="notes" placeholder="We want better setter-to-closer handoff, cleaner savings framing, battery upsell when it fits, and follow-up that moves prospects who say they need to think about it." required></textarea></label>
            <div class="row">
              <button id="submitBtn" type="submit">Build Solar Console</button>
              <button id="demoBtn" type="button" class="ghost">Load demo</button>
            </div>
            <div id="loading" class="loading">Estimating solar narrative, proposal stack, and media assets...</div>
            <div id="error" class="error"></div>
          </form>
        </section>

        <section class="results">
          <div id="empty" class="card">
            <h2>No solar pack yet</h2>
            <p class="sub">Generate one to get homeowner-fit framing, savings conversation, system recommendation, battery angle, follow-up scripts, and campaign assets.</p>
          </div>
          <div id="results" hidden></div>
        </section>
      </section>
    </div>

    <script>
      const form = document.getElementById("consoleForm");
      const submitBtn = document.getElementById("submitBtn");
      const demoBtn = document.getElementById("demoBtn");
      const loading = document.getElementById("loading");
      const error = document.getElementById("error");
      const empty = document.getElementById("empty");
      const results = document.getElementById("results");

      demoBtn.addEventListener("click", () => {
        form.companyName.value = "EverPeak Solar";
        form.market.value = "Phoenix, AZ";
        form.monthlyBill.value = "240";
        form.roofCondition.value = "Usable but aging";
        form.powerPriority.value = "Both savings and backup";
        form.financing.value = "Strong monthly payment story";
        form.intent.value = "Quote shopping";
        form.batteryOffer.value = "Available and strong margin";
        form.imageUrl.value = "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80";
        form.notes.value = "We want better setter-to-closer handoff, cleaner savings framing, battery upsell when it fits, and follow-up that moves prospects who say they need to think about it.";
      });

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        submitBtn.disabled = true;
        loading.style.display = "block";
        error.style.display = "none";
        try {
          const payload = Object.fromEntries(new FormData(form).entries());
          const response = await fetch("/api/console", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(payload)
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.error || "Generation failed");
          render(data);
          empty.hidden = true;
          results.hidden = false;
        } catch (err) {
          error.textContent = err.message || "Unknown error";
          error.style.display = "block";
        } finally {
          submitBtn.disabled = false;
          loading.style.display = "none";
        }
      });

      function render(data) {
        const campaigns = (data.campaigns || []).map((item) => (
          '<div class="campaign">' +
          '<h4>' + escapeHtml(item.name) + '</h4>' +
          '<p class="mini"><strong>Headline:</strong> ' + escapeHtml(item.headline) + '</p>' +
          '<p class="mini"><strong>Angle reason:</strong> ' + escapeHtml(item.angleReason) + '</p>' +
          '<p class="mini"><strong>CTA:</strong> ' + escapeHtml(item.cta) + '</p>' +
          '<p class="mini"><strong>Visual prompt:</strong> ' + escapeHtml(item.visualPrompt) + '</p>' +
          '<p class="mini"><strong>Video hook:</strong> ' + escapeHtml(item.videoPrompt) + '</p>' +
          renderList(item.storyboard || []) +
          '</div>'
        )).join("");

        const proposalCards = (data.proposal?.planOptions || []).map((item) => (
          '<div class="card">' +
          '<h4>' + escapeHtml(item.name) + '</h4>' +
          '<p class="mini"><strong>Monthly frame:</strong> ' + escapeHtml(item.monthlyFrame) + '</p>' +
          '<p class="mini"><strong>Best for:</strong> ' + escapeHtml(item.bestFor) + '</p>' +
          '<div class="mini"><strong>Includes:</strong></div>' + renderList(item.includes || []) +
          '</div>'
        )).join("");

        const heroImage = data.media?.heroImageUrl ? '<img class="ad-image" src="' + escapeHtml(data.media.heroImageUrl) + '" alt="Solar concept image" />' : '';
        const mediaStatus = data.media?.statusNote ? '<div class="' + (data.media.heroImageUrl ? 'callout' : 'warn') + '"><strong>Media status:</strong> ' + escapeHtml(data.media.statusNote) + '</div>' : '';
        const trust = (data.scoreboard?.trustPoints || []).map((item) => '<span class="pill">' + escapeHtml(item) + '</span>').join("");

        results.innerHTML =
          '<div class="overview">' +
            metric("Homeowner fit", data.scoreboard?.fitScore + "/100") +
            metric("Estimated system", data.summary?.estimatedSystem + "") +
            metric("Battery angle", data.summary?.batteryAngle || "") +
            metric("Image ready", data.media?.heroImageUrl ? "1 concept" : "No usable image") +
          '</div>' +
          '<div class="board">' +
            '<div class="stack">' +
              '<section class="card"><h3>Consult Summary</h3>' +
              '<p class="mini"><strong>Company:</strong> ' + escapeHtml(data.summary?.companyName || "") + '</p>' +
              '<p class="mini"><strong>Market:</strong> ' + escapeHtml(data.summary?.market || "") + '</p>' +
              '<p class="mini"><strong>Lead story:</strong> ' + escapeHtml(data.summary?.leadStory || "") + '</p>' +
              '<p class="mini"><strong>Core close move:</strong> ' + escapeHtml(data.summary?.closeMove || "") + '</p>' +
              '<div style="margin-top:12px">' + trust + '</div></section>' +
              '<section class="card"><h3>Energy Narrative</h3>' +
              '<p class="mini"><strong>Current bill framing:</strong> ' + escapeHtml(data.energyNarrative?.billStory || "") + '</p>' +
              '<p class="mini"><strong>System recommendation:</strong> ' + escapeHtml(data.energyNarrative?.systemRecommendation || "") + '</p>' +
              '<p class="mini"><strong>Savings conversation:</strong> ' + escapeHtml(data.energyNarrative?.savingsTalkTrack || "") + '</p>' +
              '<p class="mini"><strong>Battery upsell:</strong> ' + escapeHtml(data.energyNarrative?.batteryUpsell || "") + '</p>' +
              '<p class="mini"><strong>Roof condition handling:</strong> ' + escapeHtml(data.energyNarrative?.roofHandling || "") + '</p>' +
              '</section>' +
              '<section class="card"><h3>Follow-Up Assets</h3>' +
              '<p class="mini"><strong>Setter opener:</strong> ' + escapeHtml(data.salesAssets?.setterScript || "") + '</p>' +
              '<p class="mini"><strong>Closer opener:</strong> ' + escapeHtml(data.salesAssets?.closerScript || "") + '</p>' +
              '<p class="mini"><strong>SMS:</strong> ' + escapeHtml(data.salesAssets?.smsFollowUp || "") + '</p>' +
              '<p class="mini"><strong>Email subject:</strong> ' + escapeHtml(data.salesAssets?.emailSubject || "") + '</p>' +
              '<p class="mini"><strong>Email body:</strong> ' + escapeHtml(data.salesAssets?.emailBody || "") + '</p>' +
              '<div class="mini"><strong>Objection handling:</strong></div>' + renderList(data.salesAssets?.objectionHandling || []) +
              '</section>' +
            '</div>' +
            '<div class="stack">' +
              '<section class="card"><h3>Proposal Options</h3><div class="triple">' + proposalCards + '</div>' +
              '<div class="callout" style="margin-top:14px"><strong>Tax-credit framing:</strong> ' + escapeHtml(data.proposal?.taxCreditFraming || "") + '</div>' +
              '<div class="warn" style="margin-top:12px"><strong>Compliance note:</strong> ' + escapeHtml(data.proposal?.complianceNote || "") + '</div>' +
              '</section>' +
              '<section class="card"><h3>Campaign Angles</h3>' + campaigns + '</section>' +
              '<section class="card"><h3>Launch Plan</h3>' +
              '<div class="mini"><strong>This week:</strong></div>' + renderList(data.launchPlan?.thisWeek || []) +
              '<div class="mini"><strong>Next 30 days:</strong></div>' + renderList(data.launchPlan?.next30Days || []) +
              '<div class="mini"><strong>KPIs:</strong></div>' + renderList(data.launchPlan?.kpis || []) +
              '</section>' +
              '<section class="card"><h3>Media Concept</h3>' +
              '<p class="mini"><strong>Primary visual prompt:</strong> ' + escapeHtml(data.media?.primaryVisualPrompt || "") + '</p>' +
              '<p class="mini"><strong>Video hook:</strong> ' + escapeHtml(data.media?.videoHook || "") + '</p>' +
              '<div class="mini"><strong>Storyboard:</strong></div>' + renderList(data.media?.storyboard || []) +
              mediaStatus + heroImage + '</section>' +
            '</div>' +
          '</div>';
      }

      function metric(label, value) {
        return '<div class="metric"><span>' + escapeHtml(label) + '</span><strong>' + escapeHtml(value || "") + '</strong></div>';
      }

      function renderList(items) {
        if (!Array.isArray(items) || !items.length) return '<div class="mini">No items returned.</div>';
        return '<ol>' + items.map((item) => '<li class="mini">' + escapeHtml(item) + '</li>').join("") + '</ol>';
      }

      function escapeHtml(value) {
        return String(value ?? "")
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;")
          .replaceAll("'", "&#39;");
      }
    </script>
  </body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return new Response(APP_HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    }

    if (request.method === "POST" && (url.pathname === "/api/console" || url.pathname === "/api/promo-pack")) {
      try {
        const payload = await request.json();
        const notes = String(payload.notes || "").trim();
        if (!notes) return json({ error: "Business notes are required." }, 400);

        const workspace = await buildWorkspace({
          companyName: String(payload.companyName || "Solar company").trim(),
          market: String(payload.market || "Local market").trim(),
          monthlyBill: Number(payload.monthlyBill || 180),
          roofCondition: String(payload.roofCondition || "Good for solar now"),
          powerPriority: String(payload.powerPriority || "Lower utility bills"),
          financing: String(payload.financing || "Loan + cash options"),
          intent: String(payload.intent || "Warm lead, booked consult"),
          batteryOffer: String(payload.batteryOffer || "Available if needed"),
          notes,
          imageUrl: String(payload.imageUrl || "").trim()
        });

        if (url.pathname === "/api/promo-pack") {
          return json({
            summary: {
              targetBuyer: workspace.summary.leadStory,
              positioning: workspace.summary.closeMove,
              bestUse: workspace.launchPlan.thisWeek.join(" ")
            },
            promos: workspace.campaigns.map((item) => ({
              name: item.name,
              headline: item.headline,
              subcopy: item.angleReason,
              cta: item.cta,
              visualPrompt: item.visualPrompt,
              editPrompt: item.editPrompt,
              videoPrompt: item.videoPrompt,
              storyboard: item.storyboard
            })),
            launchMoves: workspace.launchPlan.thisWeek,
            serviceOffer: {
              packageName: "Solar Proposal Console",
              priceIdea: "$900-$1800 monthly plus onboarding",
              upsell: "Add utility-region templates, financing calculators, CRM sync, and appointment workflows."
            },
            promoCount: workspace.campaigns.length,
            imageCount: workspace.media.heroImageUrl ? 1 : 0,
            videoReadyCount: workspace.campaigns.filter((item) => item.videoPrompt).length
          });
        }

        return json(workspace);
      } catch (error) {
        return json({ error: error.message || "Failed to build solar workspace." }, 500);
      }
    }

    return new Response("Not found", { status: 404 });
  }
};

async function buildWorkspace(input) {
  const strategy = buildStrategy(input);
  const media = await buildMedia(strategy.primaryCampaign, input.imageUrl);
  return {
    summary: {
      companyName: input.companyName,
      market: input.market,
      estimatedSystem: strategy.estimatedSystem,
      batteryAngle: strategy.batteryAngle,
      leadStory: strategy.leadStory,
      closeMove: strategy.closeMove
    },
    scoreboard: strategy.scoreboard,
    energyNarrative: strategy.energyNarrative,
    salesAssets: strategy.salesAssets,
    proposal: strategy.proposal,
    campaigns: strategy.campaigns,
    launchPlan: strategy.launchPlan,
    media
  };
}

function buildStrategy(input) {
  const bill = Number.isFinite(input.monthlyBill) ? input.monthlyBill : 180;
  const roofBundle = input.roofCondition.includes("Needs roof");
  const agingRoof = input.roofCondition.includes("aging");
  const batteryPriority = input.powerPriority.includes("backup") || input.powerPriority.includes("Both");
  const strongBattery = input.batteryOffer.includes("strong margin");
  const strongFinancing = input.financing.includes("Strong");
  const skeptical = input.intent.includes("skeptical") || input.intent.includes("Quote shopping");

  const estimatedSystem = `${Math.max(5.5, Math.min(16, (bill / 30))).toFixed(1)} kW suggested`;
  const fitScore = Math.min(
    96,
    52 +
      (bill >= 220 ? 14 : bill >= 160 ? 9 : 4) +
      (batteryPriority ? 9 : 0) +
      (strongFinancing ? 8 : 0) +
      (roofBundle ? -4 : agingRoof ? -1 : 6) +
      (skeptical ? -2 : 5)
  );

  const leadStory = batteryPriority
    ? "Homeowner is motivated by both utility-bill pressure and resilience against outages."
    : "Homeowner is primarily motivated by monthly utility pain and the desire to stop rent-like power bills.";

  const batteryAngle = batteryPriority
    ? "Lead battery as peace-of-mind plus solar optimization, not as a generic add-on."
    : strongBattery
      ? "Offer battery as an upgrade path after the savings story lands."
      : "Keep battery secondary unless outage concerns come up.";

  const closeMove = roofBundle
    ? "Sell the homeowner on one coordinated roof-plus-solar project instead of two future headaches."
    : strongFinancing
      ? "Translate big system cost into stable monthly economics before discussing gross project total."
      : "Anchor the close on long-term energy control and clear install process.";

  const campaignOne = {
    name: "Bill Shock Reset",
    headline: "Show Homeowners What Their Utility Bill Is Costing Them Over the Next 5 Years",
    angleReason: "Works because it reframes solar from a gadget purchase into a monthly cash-flow decision.",
    cta: "Book Energy Review",
    visualPrompt: "Solar consultant reviewing utility bill and rooftop solar plan with homeowners at kitchen table, bright natural light, premium residential solar campaign image.",
    editPrompt: "Turn this solar or roof photo into a bill-reduction campaign ad with overlay text 'Take Back Control From Your Utility Bill'.",
    videoPrompt: "Vertical ad showing rising utility bill, solar plan reveal, and homeowner relief with text 'Stop Renting Your Power'.",
    storyboard: [
      "Shot 1: Utility bill frustration with text 'Still Paying More Every Year?'",
      "Shot 2: Solar plan and savings framing with overlay 'See Your Home Energy Options'",
      "Shot 3: Happy homeowner close with text 'Book Your Energy Review'"
    ]
  };

  const campaignTwo = {
    name: batteryPriority ? "Backup Power Ownership" : "Roof + Solar Coordination",
    headline: batteryPriority ? "Keep the Home Running When the Grid Drops" : "Handle the Roof and Solar Decision in One Plan",
    angleReason: batteryPriority
      ? "Works because resilience creates urgency that pure savings pitches often miss."
      : "Works because a coordinated roof-plus-solar story removes friction and future regret.",
    cta: batteryPriority ? "See Battery Options" : "Book Roof + Solar Consult",
    visualPrompt: batteryPriority
      ? "Modern home with rooftop solar and battery backup system, evening glow, resilient energy lifestyle ad aesthetic."
      : "Roof replacement and solar planning scene with contractor and homeowner, integrated exterior upgrade campaign image.",
    editPrompt: batteryPriority
      ? "Turn this home image into a solar plus battery backup ad with overlay text 'Power Through the Next Outage'."
      : "Turn this roof image into a coordinated roof plus solar ad with overlay text 'One Project. One Plan.'.",
    videoPrompt: batteryPriority
      ? "Vertical ad showing outage anxiety, battery-backed solar system, and calm lit home with text 'Own Your Backup Power'."
      : "Vertical ad showing aging roof, bundled roof-plus-solar plan, and finished home with text 'Upgrade Once, Do It Right'.",
    storyboard: [
      "Shot 1: Homeowner pain point with text 'What Happens When Rates Rise or Power Fails?'",
      "Shot 2: System or bundle explanation with overlay 'Built for Smart Homeowners'",
      "Shot 3: Final confidence shot with text 'See Your Best-Fit Energy Plan'"
    ]
  };

  const campaignThree = {
    name: strongFinancing ? "Monthly Payment Clarity" : "Trusted Solar Consult",
    headline: strongFinancing ? "Lead With the Monthly Number Before the Big Project Number" : "Make the Solar Decision Feel Simpler, Not Harder",
    angleReason: strongFinancing
      ? "Works because solar buyers often stall on total system price, not on monthly economics."
      : "Works because trust and process clarity beat generic savings hype for uncertain homeowners.",
    cta: strongFinancing ? "Check Payment Scenarios" : "Talk to a Solar Advisor",
    visualPrompt: strongFinancing
      ? "Solar advisor presenting clear monthly payment options to homeowners, optimistic premium residential sales image."
      : "Friendly local solar advisor on-site with homeowners, trustworthy consult atmosphere, premium clean-energy sales image.",
    editPrompt: strongFinancing
      ? "Turn this install image into a financing-first solar ad with overlay text 'Clear Monthly Options'."
      : "Turn this install image into a trusted consult ad with overlay text 'Start With a Simple Solar Review'.",
    videoPrompt: strongFinancing
      ? "Vertical ad showing monthly bill comparison, solar payment framing, and a yes-decision moment."
      : "Vertical ad showing homeowner questions, advisor clarity, and a simple consult booking call to action.",
    storyboard: [
      "Shot 1: Decision hesitation with text 'Still Comparing Solar Quotes?'",
      "Shot 2: Simple financial explanation with overlay 'Clear, Honest Solar Planning'",
      "Shot 3: Booking moment with text 'See Your Monthly Solar Options'"
    ]
  };

  return {
    estimatedSystem,
    batteryAngle,
    leadStory,
    closeMove,
    primaryCampaign: campaignOne,
    scoreboard: {
      fitScore,
      utilityPressure: bill >= 220 ? "High" : bill >= 160 ? "Moderate" : "Low-to-moderate",
      trustPoints: [
        strongFinancing ? "Monthly payment clarity" : "Transparent buy path",
        batteryPriority ? "Backup power relevance" : "Savings-first simplicity",
        roofBundle ? "Roof + solar coordination" : "Straightforward install fit",
        "Photo-backed homeowner education"
      ]
    },
    energyNarrative: {
      billStory: `At roughly $${bill}/month, the homeowner already feels persistent utility pressure. The sales story should compare staying with the utility versus owning a longer-term energy plan.`,
      systemRecommendation: `Start the conversation around an estimated ${estimatedSystem} system, then refine around roof geometry, offset goals, and financing comfort.`,
      savingsTalkTrack: strongFinancing
        ? "Do not overpromise savings. Anchor on payment stability, long-term utility exposure, and the cost of waiting."
        : "Keep the savings conversation conservative and focus on ownership, control, and long-term predictability.",
      batteryUpsell: batteryPriority || strongBattery
        ? "Battery should be framed as outage resilience, appliance continuity, and homeowner confidence, not as a generic upsell."
        : "Mention battery as an optional future add-on only after system fit is accepted.",
      roofHandling: roofBundle
        ? "Bundle roof and solar into one coordinated decision so the homeowner avoids rework risk later."
        : agingRoof
          ? "Acknowledge the aging roof early so trust stays high and future objections do not blindside the close."
          : "Use roof readiness as a trust builder and speed advantage."
    },
    salesAssets: {
      setterScript: `Hi, this is ${input.companyName}. Based on your current electric bill and what you shared in ${input.market}, the smartest next step is a quick solar fit review so we can show whether the home is a good match before you waste time comparing random quotes.`,
      closerScript: batteryPriority
        ? "What most homeowners in your position want is lower bills without feeling exposed during outages. Let me show you the cleanest way to solve both."
        : "The decision here is less about panels and more about whether you want to keep paying rising utility rates or lock into a more controlled long-term plan.",
      smsFollowUp: `Hi, this is ${input.companyName}. Based on your current bill, your home may fit around ${estimatedSystem}. If helpful, we can show a simple savings and payment path plus whether battery makes sense. Want two consult times?`,
      emailSubject: batteryPriority ? "Your solar + backup review next step" : "Your solar fit and payment options",
      emailBody: `Thanks for talking with ${input.companyName}. Our next step is to map whether your home is a strong fit for solar, what a likely system range looks like, and whether a battery or roof bundle improves the plan. We'll keep the numbers conservative and the options simple.`,
      objectionHandling: [
        "Need to think about it: restate the monthly utility pain and the cost of waiting 6-12 more billing cycles.",
        "Quote shopping: differentiate on fit, financing clarity, install process, and roof coordination rather than chasing lowest price.",
        "Worried about roof condition: show how addressing roof timing now reduces future system disruption.",
        "Unsure about battery: only push if outage resilience or critical-load confidence is already emotionally relevant."
      ]
    },
    proposal: {
      planOptions: [
        {
          name: "Core Solar",
          monthlyFrame: strongFinancing ? "Often presented as utility-competitive monthly payment" : "Best framed for cash or straightforward financing",
          bestFor: "Homeowners focused on bill pressure and simple solar ownership.",
          includes: [
            "Right-sized solar system recommendation",
            "Install process walkthrough",
            "Production and offset framing",
            "Simple homeowner education stack"
          ]
        },
        {
          name: "Solar + Battery",
          monthlyFrame: "Higher monthly number, stronger resilience narrative",
          bestFor: "Homes where outage concern, critical loads, or premium confidence matter.",
          includes: [
            "Battery backup fit discussion",
            "Critical-load or resilience framing",
            "Solar + battery proposal path",
            "Backup-power talk track"
          ]
        },
        {
          name: "Roof + Solar",
          monthlyFrame: "Use only when roof timing is a real objection or opportunity",
          bestFor: "Homes with aging roofs or homeowners who want one coordinated upgrade.",
          includes: [
            "Roof readiness conversation",
            "One-project coordination story",
            "Reduced future rework objection",
            "Higher-ticket integrated plan"
          ]
        }
      ],
      taxCreditFraming: "Mention incentives carefully as part of a broader ownership case. Never present them as guaranteed personal tax outcomes.",
      complianceNote: "Do not promise exact savings, exact offset, or guaranteed tax benefits without qualified review."
    },
    campaigns: [campaignOne, campaignTwo, campaignThree],
    launchPlan: {
      thisWeek: [
        "Create one bill-savings landing page, one battery-resilience page, and one roof-plus-solar page.",
        "Train setters to pass monthly bill, roof condition, and backup-power intent into the closer handoff.",
        "Run separate lead forms for savings-first and battery-first buyers so follow-up stays relevant."
      ],
      next30Days: [
        "Track consult-to-site-survey and site-survey-to-close, not just raw leads.",
        "Collect three strong homeowner stories split across savings, resilience, and roof-bundle cases.",
        "Build utility-region-specific proposal templates so the close feels local and credible."
      ],
      kpis: [
        "Booked consult rate",
        "Setter-to-closer handoff quality",
        "Proposal acceptance rate",
        "Battery attach rate"
      ]
    }
  };
}

async function buildMedia(primaryCampaign, imageUrl) {
  try {
    if (imageUrl) {
      const edited = await editImage(primaryCampaign, imageUrl);
      return {
        primaryVisualPrompt: primaryCampaign.visualPrompt,
        videoHook: primaryCampaign.videoPrompt,
        storyboard: primaryCampaign.storyboard,
        heroImageUrl: edited.imageUrl,
        statusNote: edited.statusNote
      };
    }
    const generated = await generateImage(primaryCampaign);
    return {
      primaryVisualPrompt: primaryCampaign.visualPrompt,
      videoHook: primaryCampaign.videoPrompt,
      storyboard: primaryCampaign.storyboard,
      heroImageUrl: generated.imageUrl,
      statusNote: generated.statusNote
    };
  } catch (error) {
    return {
      primaryVisualPrompt: primaryCampaign.visualPrompt,
      videoHook: primaryCampaign.videoPrompt,
      storyboard: primaryCampaign.storyboard,
      heroImageUrl: "",
      statusNote: `Image pipeline unavailable: ${error.message}`
    };
  }
}

async function editImage(campaign, imageUrl) {
  const sourceResponse = await fetch(imageUrl, { signal: AbortSignal.timeout(10000) });
  if (!sourceResponse.ok) throw new Error(`Unable to fetch source image (${sourceResponse.status})`);
  const contentType = sourceResponse.headers.get("content-type") || "image/jpeg";
  const extension = contentType.includes("png") ? "png" : "jpg";
  const imageBlob = await sourceResponse.blob();
  const form = new FormData();
  form.append("model", "grok-imagine-1.0-edit");
  form.append("prompt", campaign.editPrompt || campaign.visualPrompt);
  form.append("size", "1024x1792");
  form.append("image", new File([imageBlob], `source.${extension}`, { type: contentType }));

  const response = await fetch("https://wuju.de5.net/v1/images/edits", {
    method: "POST",
    signal: AbortSignal.timeout(18000),
    headers: { authorization: `Bearer ${FALLBACK_WUJU_API_KEY}` },
    body: form
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Edit failed (${response.status}): ${text.slice(0, 220)}`);
  }

  const data = await response.json();
  const value = data?.data?.[0]?.url || data?.data?.[0]?.b64_json;
  if (!isUsableImageValue(value)) return { imageUrl: "", statusNote: "Image edit completed, but no usable image was returned." };
  return { imageUrl: normalizeImage(value), statusNote: "Used source image edit flow." };
}

async function generateImage(campaign) {
  const response = await fetch("https://wuju.de5.net/v1/images/generations", {
    method: "POST",
    signal: AbortSignal.timeout(18000),
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${FALLBACK_WUJU_API_KEY}`
    },
    body: JSON.stringify({
      model: "grok-imagine-1.0",
      prompt: campaign.visualPrompt,
      size: "1024x1792"
    })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Generation failed (${response.status}): ${text.slice(0, 220)}`);
  }

  const data = await response.json();
  const value = data?.data?.[0]?.url || data?.data?.[0]?.b64_json;
  if (!isUsableImageValue(value)) return { imageUrl: "", statusNote: "Image generation completed, but no usable image was returned." };
  return { imageUrl: normalizeImage(value), statusNote: "Used text-to-image generation flow." };
}

function isUsableImageValue(value) {
  if (!value || typeof value !== "string") return false;
  const normalized = value.trim().toLowerCase();
  return normalized !== "null" && normalized !== "undefined" && normalized !== "error";
}

function normalizeImage(value) {
  if (value.startsWith("http")) return value;
  return `data:image/png;base64,${value}`;
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" }
  });
}
