---
theme: default
title: 'nav-fleet: trygge KI-agenter i Nav'
htmlAttrs:
  lang: 'no'
transition: slide-left
mdc: true
layout: cover
routerMode: hash
colorSchema: light
fonts:
  sans: 'Inter'
  serif: 'Poppins'
  mono: 'JetBrains Mono'
---

::logo::
<svg class="sky" viewBox="0 0 980 552" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="sky-bg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fffdf9"/><stop offset=".4" stop-color="#fbfbf9"/><stop offset="1" stop-color="#d9eafb"/></linearGradient>
    <pattern id="sky-dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r=".75" fill="#cbd5e1"/></pattern>
    <linearGradient id="sky-fade" gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="130"><stop offset="0" stop-color="#0067c5" stop-opacity=".75"/><stop offset="1" stop-color="#0067c5" stop-opacity="0"/></linearGradient>
    <line id="sky-trail" x1="0" y1="10" x2="0" y2="130"/>
    <filter id="sky-soft" x="-5%" y="-30%" width="110%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
    <mask id="sky-reveal" maskUnits="userSpaceOnUse" x="-90" y="0" width="180" height="320">
      <g stroke="#ffffff" stroke-width="8">
        <line class="sky-draw" x1="0" y1="10" x2="0" y2="130" pathLength="1"/>
        <line class="sky-draw" x1="-31" y1="64" x2="-31" y2="184" pathLength="1"/>
        <line class="sky-draw" x1="31" y1="64" x2="31" y2="184" pathLength="1"/>
        <line class="sky-draw" x1="-62" y1="117" x2="-62" y2="237" pathLength="1"/>
        <line class="sky-draw" x1="0" y1="117" x2="0" y2="237" pathLength="1"/>
        <line class="sky-draw" x1="62" y1="117" x2="62" y2="237" pathLength="1"/>
      </g>
    </mask>
  </defs>
  <rect width="980" height="552" fill="url(#sky-bg)"/>
  <rect width="980" height="552" fill="url(#sky-dots)" opacity=".5"/>
  <g class="sky-cloud back" fill="#e3ebf5" filter="url(#sky-soft)"><ellipse cx="-90" cy="500" rx="120" ry="38"/><ellipse cx="110" cy="488" rx="140" ry="44"/><ellipse cx="330" cy="500" rx="120" ry="36"/><ellipse cx="520" cy="484" rx="150" ry="48"/><ellipse cx="740" cy="498" rx="130" ry="38"/><ellipse cx="930" cy="480" rx="150" ry="50"/><ellipse cx="1100" cy="500" rx="110" ry="36"/><rect x="-160" y="500" width="1300" height="100"/></g>
  <g class="sky-x"><g class="sky-y"><g class="sky-bob"><g transform="translate(860 95)"><g class="sky-turn" transform="rotate(45)">
    <g class="sky-trails" mask="url(#sky-reveal)">
      <use href="#sky-trail" x="0" y="0"/>
      <use href="#sky-trail" x="-31" y="54"/>
      <use href="#sky-trail" x="31" y="54"/>
      <use href="#sky-trail" x="-62" y="107"/>
      <use href="#sky-trail" x="0" y="107"/>
      <use href="#sky-trail" x="62" y="107"/>
    </g>
    <g>
      <FleetShip x="0" y="0" scale="1.2" class="lead"/>
      <FleetShip x="-31" y="54" scale="1.2"/>
      <FleetShip x="31" y="54" scale="1.2"/>
      <FleetShip x="-62" y="107" scale="1.2"/>
      <FleetShip x="0" y="107" scale="1.2"/>
      <FleetShip x="62" y="107" scale="1.2"/>
    </g>
  </g></g></g></g></g>
  <g class="sky-cloud mid" fill="#f0f4fa" filter="url(#sky-soft)"><ellipse cx="-40" cy="522" rx="130" ry="34"/><ellipse cx="190" cy="514" rx="120" ry="38"/><ellipse cx="400" cy="526" rx="140" ry="32"/><ellipse cx="620" cy="512" rx="130" ry="40"/><ellipse cx="830" cy="526" rx="120" ry="32"/><ellipse cx="1030" cy="516" rx="130" ry="38"/><rect x="-160" y="524" width="1300" height="76"/></g>
  <g class="sky-cloud front" fill="#ffffff" filter="url(#sky-soft)"><ellipse cx="-100" cy="548" rx="120" ry="26"/><ellipse cx="90" cy="542" rx="130" ry="30"/><ellipse cx="300" cy="550" rx="120" ry="24"/><ellipse cx="500" cy="540" rx="140" ry="32"/><ellipse cx="720" cy="550" rx="120" ry="26"/><ellipse cx="910" cy="542" rx="130" ry="30"/><ellipse cx="1090" cy="550" rx="110" ry="26"/><rect x="-160" y="548" width="1300" height="52"/></g>
</svg>

::default::
<p class="cover-kicker font-mono">PLAN · GJELDENDE RETNING, IKKE LÅST</p>
<img src="/icons/fleet/nav-fleet.svg?v=8" alt="" class="cover-mark" />
<h1 class="cover-title">nav-fleet</h1>
<p class="cover-tagline">Agentene gjør forarbeidet.<br>Mennesket avgjør.</p>
<p class="cover-sub">Trygge KI-agenter i Nav, som byggeklosser</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
Overgang: «La oss se på fire agenter.»

- Dette er en plan med gjeldende retning. Den er ikke låst, og eieren har sagt at ingenting er hugget i stein
- Statusordene vi bruker: «finnes» og «kjører» er i drift, «under arbeid» bygges nå, «neste» er planlagt steg, «eksempel» viser en tenkt bruk, og «visjon» er retningen uten ferdig løsning
- Rekkefølgen i fem deler: 1) Eksempel: fire agenter, isfjellet og ett spørsmål gjennom Fleet. 2) Hvorfor og hvordan: felles behov, formål og grenser, fire moduler, fleet-runtime og flyten fra app til MCP-servere. 3) Tillit og praksis: ansvar, selvbetjening i /fleet, godkjenning og innsyn, fra registrering til første kall, tilgang og forslag mot beslutning. 4) Veien videre: status og veikart, migrering av eldre systemer, seks spørsmål og avslutning. Vedlegg: egen modell og kostnad
- Status: lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice)
- Navnet: nav-fleet, til daglig Fleet, på linje med Nais, Nada og Aksel. nav-pilot var én pilot. Fleet er en flåte i produksjon, og plattformen er flåtestyringen
- Modulene er fire: fleet-gateway, fleet-control, fleet-runtime og fleet-radar for innsyn og revisjon. I tillegg kommer et offentlig register og MCP-servere som teamene eier
- Kjente navn utenfor Nav: Rancher Fleet, Fleet (enhetsstyring) og JetBrains Fleet. Vi har ikke sjekket varemerker
-->

---
layout: default
clicks: 3
---

::header::
<h1 class="text-3xl font-bold">Fire agenter, samme behov</h1>
<p class="subtitle">Ulike team og formål. Under vannlinjen trenger alle det samme</p>

::default::
<div class="five">
  <div class="five-left">
  <div class="five-steps">
    <span :class="{ on: $clicks === 0 }">Aksel Studio <i class="st ok">finnes</i></span>
    <span :class="{ on: $clicks === 1 }">Dolly <i class="st">eksempel</i></span>
    <span :class="{ on: $clicks === 2 }">Nais Console <i class="st">eksempel</i></span>
    <span :class="{ on: $clicks === 3 }">Støtte til etterlevelse <i class="st">eksempel</i></span>
  </div>
  <div class="five-frame">
    <div class="app ax" :class="{ on: $clicks === 0 }">
      <BrowserWindow url="aksel-studio (skisse)" class="aw">
        <div class="ax-grid">
          <aside class="ax-side"><b>Prototyper</b><span class="in1">Start</span><span class="in1 on">Søknad</span><span class="in1">Kvittering</span></aside>
          <main class="ax-main">
            <div class="ax-banner"><span><b>Agenten har foreslått endringer</b></span><u>Godta</u><i>Forkast</i></div>
            <div class="ax-page"><div class="ax-head">Nav</div><h4>Søknad om tjeneste</h4><small>Steg 1 av 3</small><div class="bar"><i></i></div><div class="ax-card"><b>Om deg</b><label>Fornavn</label><div class="fld"></div><label>Etternavn</label><div class="fld"></div><label>Telefon</label><div class="fld s"></div><label>E-post</label><div class="fld"></div></div><div class="ax-btns"><u>Neste</u><i>Avbryt</i></div></div>
          </main>
          <aside class="ax-chat"><p class="me">Foreslå en endring for å gjøre dette litt mer forseggjort</p><div class="bot">Jeg foreslår:<ul><li>en ingress øverst</li><li>hjelpetekst på feltene</li><li>tydeligere neste-knapp</li></ul></div><small class="ax-file">Forslag til 1 fil</small><div class="inp">Melding til agenten …</div></aside>
        </div>
      </BrowserWindow>
    </div>
    <div class="app dl" :class="{ on: $clicks === 1 }">
      <BrowserWindow url="dolly (skisse)" class="aw">
        <div class="dl-bar"><b class="dl-nav">Nav</b><b class="dl-word">Dolly</b><span class="dl-ok">Systemstatus</span><span class="dl-menu">Personer · Organisasjoner · Endringsmelding · Dokumentasjon</span><span class="dl-user">Testbruker</span></div>
        <div class="dl-page">
          <small class="dl-crumb">Hjem / Personer / Gruppe</small>
          <h4>Testgruppe for søknad</h4>
          <div class="dl-info"><span><b>Eier</b> Testbruker</span><span><b>Antall personer</b> 12</span><span><b>Sist endret</b> 20.11</span><span><b>Hensikt</b> Testing av søknad</span></div>
          <div class="dl-links">Legg til på alle · Flytt personer · Rediger · Eksporter til Excel</div>
          <div class="dl-btns"><u>Opprett personer</u><i class="dl-out">Importer personer</i><span class="dl-search">Søk</span></div>
          <div class="dl-toggle"><span>Personer (12)</span><span class="on">Bestillinger (3)</span></div>
          <table class="dl-tab"><tr><th>ID</th><th>Antall personer</th><th>Type</th><th>Miljø</th><th>Status</th></tr><tr><td>•••••</td><td>12</td><td>NAV-syntetisk</td><td>Q1</td><td class="okc">✓</td></tr></table>
          <div class="dl-exp"><div class="dl-sh">Bestillingsstatus</div><p>Opprett persondetaljer <span class="okc">✓</span></p><p>Ordre til PDL <span class="okc">✓</span></p><p>Person finnes i PDL <span class="okc">✓</span></p><div class="dl-sh">Bestillingskriterier</div><p>Antall: 12 · NAV-syntetisk · Q1</p></div>
        </div>
        <div class="dl-chat"><p class="me">Lag 20 testpersoner med to arbeidsforhold og et barn</p><p class="bot">Jeg har fylt ut bestillingen: 20 × NAV-syntetisk, 2 arbeidsforhold, 1 barn, miljø Q1. Sjekk den og trykk «Opprett personer».</p></div>
        <span class="dl-fab"><span class="i-carbon-chat" /></span>
      </BrowserWindow>
    </div>
    <div class="app nc" :class="{ on: $clicks === 2 }">
      <BrowserWindow url="nais console (skisse)" class="aw">
        <div class="nc-top"><b>Nais Console</b> / team</div>
        <div class="nc-grid">
          <nav><span>Applications</span><span>Jobs</span><span>Secrets</span><span>Postgres</span><span>Alerts</span><span>Deployments</span><span>Cost</span></nav>
          <main>
            <h4>min-app <em>dev-gcp</em></h4>
            <div class="nc-tabs"><span class="on">Overview</span><span>Deployments</span><span>Logs</span><span>Events</span></div>
            <div class="nc-cards"><div><b>0</b> issues</div><div><b>1/1</b> instances ready</div></div>
            <div class="nc-ask"><b>Spør Nais:</b> Hemmeligheten finnes ikke i miljøet. Jeg foreslår å legge den til i manifestet. <u>Opprett PR</u></div><table class="nc-list"><tr><th>Instans</th><th>Status</th><th>Restarter</th></tr><tr><td>min-app-7c9f</td><td>Running</td><td>0</td></tr><tr><td>min-app-5b2d</td><td>Terminated</td><td>3</td></tr></table><div class="nc-cards"><div><b>Siste utrulling</b><br>for 12 minutter siden</div><div><b>Image</b><br>min-app:2026.11</div></div>
          </main>
          <aside><b>Recent events</b><p class="warn">Health check failed: readiness check failed, connection refused</p><p class="warn">Mount failed: secret not found<u class="fx">Forklar</u></p><p class="info">Scaled up: 1 replica</p><p class="info">Deployment started</p><p class="info">Image pulled</p></aside>
        </div>
      </BrowserWindow>
    </div>
    <div class="app tt" :class="{ on: $clicks === 3 }">
      <BrowserWindow url="støtte til etterlevelse (skisse)" class="aw">
        <div class="tt-tabs"><span class="on">Etterlevelse</span><span>Krav</span><span>Kilder</span></div>
        <div class="tt-grid">
          <main>
            <h4>Krav til dokumentasjon for min-app</h4>
            <div class="tt-buckets"><div><b>14</b>Ferdig</div><div class="m"><b>3</b>Utkast klar</div><div><b>2</b>Mangler svar</div></div>
            <div class="tt-group"><b>K123 · Tilgangsstyring</b><span>Kilder: nais.yaml, Behandlingskatalogen</span></div>
            <div class="tt-group"><b>K148 · Logging og sporbarhet</b><span>Kilder: kodebase, Nais-oppsett</span></div>
            <table class="tt-list"><tr><th>Krav</th><th>Kilde</th><th>Status</th></tr><tr><td>K123</td><td>nais.yaml</td><td>utkast klar</td></tr><tr><td>K148</td><td>kodebase</td><td>utkast klar</td></tr><tr><td>K162</td><td>Behandlingskat.</td><td>utkast klar</td></tr></table>
          </main>
          <aside class="tt-chat"><p class="bot">Utkast til K123 er klart med kilder fra kode, Nais-oppsett og Behandlingskatalogen.</p><div class="tt-pr">Forslag til svar (K123) <u>Godkjenn</u></div><small>Teamet godkjenner svaret</small></aside>
        </div>
      </BrowserWindow>
    </div>
  </div>
  </div>
  <div class="five-text">
  <div class="uc-stack">
    <div class="uc" :class="{ on: $clicks === 0 }">
      <h3>Aksel Studio <span class="chip green">finnes</span></h3>
      <p>Designeren beskriver hva hun vil ha.</p>
      <p>Agenten foreslår en prototype med Aksel-komponenter.</p>
      <p>Ingenting endres før designeren trykker Godta.</p>
    </div>
    <div class="uc" :class="{ on: $clicks === 1 }">
      <h3>Dolly <span class="chip amber">eksempel</span></h3>
      <p>Testeren ber om testpersoner med vanlige ord.</p>
      <p>Agenten fyller ut bestillingen med syntetiske data.</p>
      <p>Ingenting bestilles før testeren trykker Opprett personer.</p>
    </div>
    <div class="uc" :class="{ on: $clicks === 2 }">
      <h3>Nais Console <span class="chip amber">eksempel</span></h3>
      <p>Utvikleren lurer på hvorfor appen feiler.</p>
      <p>Agenten leser hendelsene og forklarer årsaken.</p>
      <p>Utvikleren bestemmer om rettelsen skal bli en PR.</p>
    </div>
    <div class="uc" :class="{ on: $clicks === 3 }">
      <h3>Støtte til etterlevelse <span class="chip amber">eksempel</span></h3>
      <p>Verktøyet eksponerer data som en MCP-server i Fleet, uten eget KI-prosjekt.</p>
      <p>Agenten leser kode, Nais-oppsett og Behandlingskatalogen og skriver utkast per krav med kilder.</p>
      <p>Teamet kontrollerer og godkjenner svaret.</p>
    </div>
  </div>
  <p class="uc-common">Alle fire trenger det samme under: identitet, regler for verktøy, isolert kjøring, godkjenning og sporing.</p>
</div>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Klikk gjennom fire apper. Agenten sitter inne i appen, slik teamet har bygget den. Linjen nederst til høyre leder over til isfjellet
- Alle skissene er forenklet. Navn og tall er oppdiktet
- Aksel Studio (finnes): designeren ber agenten forbedre en prototype. Agenten foreslår, og ingenting endres før designeren trykker Godta. Byggingen kjører i en sandkasse
- Dolly (eksempel): agenten gjør en setning om til en bestilling av syntetiske testpersoner. Bestill krever et klikk. Bare syntetiske data
- Nais Console (eksempel): agenten forklarer en hendelse og finner årsaken. Den leser bare. Å opprette en PR krever et klikk
- Støtte til etterlevelse (eksempel): et eksisterende etterlevelsesverktøy trenger ikke et eget KI-prosjekt. Det eksponerer data som en MCP-server i Fleet og får agent i egen app, i VS Code, Copilot CLI, OpenCode og senere fleet-runtime, med identitet, regler og revisjon inkludert. Agenten leser kode, Nais-oppsett og Behandlingskatalogen og foreslår svar per krav med kilder. Teamet godkjenner
- Data om Navs brukere (innbyggere og saksdata) er aldri tillatt i Fleet. Derfor viser vi bare interne verktøy og syntetiske testdata
- Overgang: «La oss se hva som skjer under vannlinjen for den første av dem.»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Chatten er bare toppen av isfjellet</h1>
<p class="subtitle">Designagenten i Aksel Studio. Fleet tar seg av det som ligger under vannlinjen <span class="chip amber align-middle ml-2">Eksempel · forslag</span></p>

::default::
<div class="tip">
  <BrowserWindow url="aksel-studio · konsept: søknadsskjema (skisse)" class="tip-win" role="img" aria-label="Skisse av Aksel Studio med en KI-assistent i et sidepanel. Fem nummererte punkter i chatten svarer til fem byggeklosser: fleet-gateway handler på vegne av designeren, fleet-control slipper bare til verktøy agenten har lov til, fleet-runtime bygger isolert uten nøkler i sandkassen, appen ber designeren si ja før en bestilling, og fleet-radar viser revisjon og kostnad for hvert steg.">
    <div class="km-top">
      <strong>Aksel Studio</strong>
      <span class="on">Søknadsskjema</span>
      <span>Konsepter</span>
      <span class="km-login">Ola N. <b class="pin a-fade" style="--d: 0.9s">1</b></span>
    </div>
    <div class="ch">
      <div class="ch-case">
        <h2>Søknadsskjema</h2>
        <dl><dt>Status</dt><dd>Utkast</dd><dt>Sider</dt><dd>3</dd><dt>Forslag</dt><dd>2 nye</dd></dl>
        <div class="ch-doc"></div><div class="ch-doc short"></div><div class="ch-doc"></div><div class="ch-doc short"></div>
      </div>
      <div class="ch-chat">
        <div class="ch-head"><span class="i-carbon-chat-bot" /> Assistent <b class="pin a-fade" style="--d: 1.5s">3</b></div>
        <p class="ch-user a-rise" style="--d: 0.2s">Lag en prototype av skjemaet med testdata.</p>
        <p class="ch-tool a-fade" style="--d: 0.45s"><span class="i-carbon-build-tool" /> Bygger prototypen <b class="pin a-fade" style="--d: 1.2s">2</b></p>
        <p class="ch-bot a-rise" style="--d: 0.6s">Prototypen er klar. Den trenger en testperson fra Dolly.</p>
        <div class="ch-approve a-rise" style="--d: 0.75s"><span>Bestille testperson?</span><u>Ja</u><i>Nei</i><b class="pin a-fade" style="--d: 1.8s">4</b></div>
        <p class="ch-foot">KI kan ta feil · hvert steg revideres <b class="pin a-fade" style="--d: 2.1s">5</b></p>
      </div>
    </div>
  </BrowserWindow>
  <div class="tip-stack">
    <div class="tip-see"><span class="i-carbon-user-avatar" /><div><strong>Det brukeren ser</strong>Chatten i teamets egen app</div><em>teamet eier</em></div>
    <div class="tip-water"><span>vannlinjen</span></div>
    <div class="tip-fleet a-rise" style="--d: 0.9s">
      <div class="tip-fleet-head"><img src="/icons/fleet/nav-fleet.svg?v=8" alt="" /><strong>nav-fleet</strong><em>felles for alle team</em></div>
      <ol>
        <li class="a-rise" style="--d: 0.9s"><b class="pin">1</b><span>Handler på vegne av Ola</span><code>fleet-gateway</code></li>
        <li class="a-rise" style="--d: 1.2s"><b class="pin">2</b><span>Bare verktøy agenten har lov til</span><code>fleet-control</code></li>
        <li class="a-rise" style="--d: 1.5s"><b class="pin">3</b><span>Bygger isolert, uten nøkler</span><code>fleet-runtime</code></li>
        <li class="a-rise" style="--d: 1.8s"><b class="pin">4</b><span>Ingen bestilling uten ja fra Ola</span><code>appen</code></li>
        <li class="a-rise" style="--d: 2.1s"><b class="pin">5</b><span>Revisjon og kostnad per steg</span><code>fleet-radar</code></li>
      </ol>
    </div>
    <div class="tip-base a-fade" style="--d: 2.4s">Teamets egen modell · MCP-servere fra teamene · Nais</div>
  </div>
</div>
<p class="footnote tight a-fade" style="--d: 2.6s">Teamet eier appen, agenten og det agenten gjør. Fleet leverer byggeklossene under vannlinjen og håndhever reglene.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Svar på spørsmålet «er ikke dette bare en chat på en side?». Chatvinduet er enkelt. Det som gjør det trygt å sette i produksjon, ligger under vannlinjen
- Eksemplet er Aksel Studio, der designere lager prototyper med KI. Navnet Ola og konseptet er oppdiktet. Flyttingen til Fleet er et forslag
- Gå gjennom punktene i rekkefølge. Hvert nummer i chatten svarer til en byggekloss
- Punkt 1: fleet-gateway vet hvem brukeren er og hvilken agent som spør, og bytter til et token per verktøy
- Punkt 2: fleet-control har agentprofilen. Den sier hvilke verktøy agenten får bruke. Rettighetene er snittet av det brukeren, MCP-serveren og agenten har lov til
- Punkt 3: bygget kjører i fleet-runtime. Sandkassen er stengt for trafikk ut, og modellnøkler legges på utenfor sandkassen
- Punkt 4: å bestille i Dolly er skriving. Appen spør brukeren, og jobben venter på svaret. At jobben kan pause og spørre, kommer etter fase 1
- Ja/Nei i chatten bekrefter bare ett enkelt verktøykall. Viktigere godkjenninger, som et etterlevelsesvar eller en PR, tas i løsningen med brukerens egen innlogging (se «Agenten foreslår, mennesket bestemmer»)
- Punkt 5: fleet-radar viser revisjonen av hvert kall med bruker og agent, og bruken per team og agent
- Data: bare åpne og interne data og syntetiske testdata. Data om Navs brukere er aldri tillatt i Fleet
- Overgang: «Hva skjer egentlig under vannlinjen når Ola trykker enter?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Fleet passer på hvert steg</h1>
<p class="subtitle">Ett spørsmål, fem steg under vannlinjen <span class="chip amber align-middle ml-2">Eksempel · forslag</span></p>

::default::
<svg class="dg seq" viewBox="0 0 880 340" role="img" aria-label="Sekvensdiagram i fem steg. 1: Ola spør i Aksel Studio, og appen starter en jobb i fleet-runtime. 2: Agenten spør teamets egen modell, og nøkkelen legges på utenfor sandkassen. 3: Agenten søker etter testpersoner i Dolly gjennom fleet-gateway, og fleet-control sjekker at agenten har lov. 4: Agenten foreslår å bestille en testperson, og Ola sier ja i appen. 5: Agenten bestiller gjennom fleet-gateway, som sjekker godkjenningen, og jobben avsluttes med et artefakt. Nederst viser fleet-radar én revisjonslinje per steg.">
  <defs><marker id="ar9" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
  <rect x="15.0" y="0" width="110" height="44" rx="8" class="b"/><text x="70" y="19" class="t" text-anchor="middle">Ola i appen</text><text x="70" y="36" class="s" text-anchor="middle">Aksel Studio</text><line x1="70" y1="44" x2="70" y2="284" class="life"/><rect x="215.0" y="0" width="150" height="44" rx="8" class="p"/><text x="290" y="19" class="t" text-anchor="middle">Agent</text><text x="290" y="36" class="s" text-anchor="middle">fleet-runtime</text><line x1="290" y1="44" x2="290" y2="284" class="life"/><rect x="425.0" y="0" width="150" height="44" rx="8" class="p"/><text x="500" y="19" class="t" text-anchor="middle">fleet-gateway</text><text x="500" y="36" class="s" text-anchor="middle">sjekker verktøykall</text><line x1="500" y1="44" x2="500" y2="284" class="life"/><rect x="635.0" y="0" width="110" height="44" rx="8" class="b"/><text x="690" y="19" class="t" text-anchor="middle">Modell</text><text x="690" y="36" class="s" text-anchor="middle">teamets egen</text><line x1="690" y1="44" x2="690" y2="284" class="life"/><rect x="760.0" y="0" width="110" height="44" rx="8" class="b"/><text x="815" y="19" class="t" text-anchor="middle">Verktøy</text><text x="815" y="36" class="s" text-anchor="middle">Dolly</text><line x1="815" y1="44" x2="815" y2="284" class="life"/>
  <rect x="0" y="292" width="880" height="46" rx="8" class="n"/><text x="10" y="302" class="s rad">revisjon i fleet-radar</text>
  <g v-click><line x1="70" y1="74" x2="282" y2="74" class="a" marker-end="url(#ar9)"/><text x="190" y="68" class="s" text-anchor="middle">Start jobb (jobb-API)</text><rect x="47" y="59" width="18" height="18" rx="4" class="pn"/><text x="56" y="71.5" class="pnt" text-anchor="middle">1</text><rect x="282" y="64" width="16" height="200" rx="3" class="sbx"/><text x="276" y="100" class="s sbt" text-anchor="end">sandkasse for jobben</text><g><g class="lg"><rect x="18" y="306" width="132" height="24" rx="5"/><text x="84" y="322" text-anchor="middle">1 · Ola · start</text></g></g></g>
  <g v-click><line x1="298" y1="112" x2="690" y2="112" class="a" marker-end="url(#ar9)"/><text x="400" y="106" class="s" text-anchor="middle">Lag skjemaet</text><rect x="307" y="87" width="18" height="18" rx="4" class="pn"/><text x="316" y="99.5" class="pnt" text-anchor="middle">2</text><text x="560" y="126" class="s gwt" text-anchor="middle">nøkkelen legges på utenfor sandkassen</text><line x1="690" y1="140" x2="300" y2="140" class="a ret" marker-end="url(#ar9)"/><g class="lg"><rect x="162" y="306" width="132" height="24" rx="5"/><text x="228" y="322" text-anchor="middle">2 · modell · ok</text></g></g>
  <g v-click><line x1="298" y1="168" x2="815" y2="168" class="a" marker-end="url(#ar9)"/><circle cx="500" cy="168" r="4.5" class="gwd"/><text x="400" y="162" class="s" text-anchor="middle">Finn testpersoner</text><rect x="307" y="143" width="18" height="18" rx="4" class="pn"/><text x="316" y="155.5" class="pnt" text-anchor="middle">3</text><g class="chk"><rect x="410" y="174" width="180" height="20" rx="10"/><text x="500" y="188" text-anchor="middle">fleet-control: agenten har lov ✓</text></g><line x1="815" y1="206" x2="300" y2="206" class="a ret" marker-end="url(#ar9)"/><text x="720" y="200" class="s" text-anchor="middle">ingen passer</text><g class="lg"><rect x="306" y="306" width="132" height="24" rx="5"/><text x="372" y="322" text-anchor="middle">3 · lesing · ok</text></g></g>
  <g v-click><line x1="282" y1="232" x2="70" y2="232" class="a ret" marker-end="url(#ar9)"/><text x="180" y="226" class="s" text-anchor="middle">Bestille testperson?</text><rect x="77" y="207" width="18" height="18" rx="4" class="pn"/><text x="86" y="219.5" class="pnt" text-anchor="middle">4</text><g class="chk"><rect x="20" y="240" width="200" height="20" rx="10"/><text x="120" y="254" text-anchor="middle">Ola sier ja i appen ✓</text></g><g class="lg"><rect x="450" y="306" width="132" height="24" rx="5"/><text x="516" y="322" text-anchor="middle">4 · godkjent</text></g></g>
  <g v-click><line x1="298" y1="258" x2="815" y2="258" class="a" marker-end="url(#ar9)"/><circle cx="500" cy="258" r="4.5" class="gwd"/><text x="580" y="252" class="s" text-anchor="middle">Bestill testperson</text><rect x="307" y="233" width="18" height="18" rx="4" class="pn"/><text x="316" y="245.5" class="pnt" text-anchor="middle">5</text><text x="290" y="280" class="s" text-anchor="middle">jobben avsluttes, resultat som artefakt</text><g class="chk"><rect x="420" y="264" width="160" height="20" rx="10"/><text x="500" y="278" text-anchor="middle">fleet-gateway: godkjent ✓</text></g><g class="lg"><rect x="594" y="306" width="132" height="24" rx="5"/><text x="660" y="322" text-anchor="middle">5 · skriving · ok</text></g></g>
</svg>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Samme eksempel som forrige lysbilde. Klikk gjennom stegene
- 1: Aksel Studio starter en agentjobb gjennom jobb-API-et i fleet-control og får en jobb-ID. Jobben kjører i en egen sandkasse i fleet-runtime
- 2: Agenten spør teamets egen modell, først Vertex AI i teamets eget GCP-prosjekt. Nøkkelen legges på utenfor sandkassen, så agenten ser den aldri
- 3: Agenten søker i Dolly gjennom fleet-gateway. fleet-control sier hva agentprofilen har lov til. Dolly lager bare syntetiske testpersoner
- 4: Å bestille er skriving. Appen spør Ola, og jobben venter. At jobben kan pause og spørre via appen, er utenfor fase 1
- Ja/Nei i appen bekrefter bare ett enkelt verktøykall. Viktigere godkjenninger, som et etterlevelsesvar eller en PR, tas i løsningen med brukerens egen innlogging (se «Agenten foreslår, mennesket bestemmer»)
- 5: Bestillingen går gjennom fleet-gateway, som sjekker godkjenningen. Jobben avsluttes, og resultatet kommer som et artefakt
- Nederst: fleet-radar viser én revisjonslinje per steg, med bruker, agent, verktøy, utfall og trace-ID
- Teamet har skrevet appen, chatten og agenten. Resten er Fleet
- Overgang: «Hvorfor skal ikke hvert team bygge alt dette selv?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Mange team trenger det samme, men bygger det hver for seg</h1>
<p class="subtitle">Det gir dobbeltarbeid når KI skal fra forsøk til produksjon</p>

::default::
<div class="shift">
  <div></div>
  <div class="shift-h">I dag: forsøk</div>
  <div class="shift-h now">Med Fleet: produksjon</div>
  <div class="shift-l">Formål</div>
  <div>Teste hva KI kan brukes til</div>
  <div class="now">Drifte KI stabilt i tjenester</div>
  <div class="shift-l">Styring</div>
  <div>Hvert team finner sin egen løsning</div>
  <div class="now">Plattformen håndhever felles regler ett sted</div>
  <div class="shift-l">Tilgang</div>
  <div>Hver app løser tilgang med egen kode</div>
  <div class="now">Knyttet til hvem appen og brukeren er</div>
  <div class="shift-l">Kostnad</div>
  <div>Ingen samlet oversikt</div>
  <div class="now">Synlig per team og agent, med budsjett og stopp <span class="chip amber ml-1">neste</span></div>
</div>
<p class="footnote">Alle trenger det samme: tilgang på vegne av brukeren, trygge verktøy og modeller, og sporing av hva agenten gjorde.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
Overgang: «Hva er formålet, og hva skal Fleet ikke gjøre?»

- Hovedpoenget: mange team og tjenester trenger det samme. Uten en felles plattform løser hvert team det alene, med egen kode for tokener, egne verktøy og egen logging
- Det er også en risiko når hvert team bygger selv: hver løsning må få sin egen sikkerhetsvurdering, og feil gjentas
- Vi telte i november seks apper med egen kode for brukertokener, og fire ulike måter å handle på vegne av en bruker. Tallene gjelder repoene vi har lest
- At neste team kopierer dette mønsteret, er en hypotese
- Det finnes nå en styringsmodell for Fleet. Den sier hvem som eier hva, se «Teamet eier agenten» senere i presentasjonen

Kilder, bare hvis noen spør:
- MCP, spesifikasjon 2025-11-25: serveren skal ikke sende videre tokenet den fikk fra klienten. https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization
- Entra Agent ID, On-Behalf-Of-flyt for agenter. https://learn.microsoft.com/en-us/entra/agent-id/agent-on-behalf-of-oauth-flow
- Agentidentitet er ikke ferdig standardisert. En oversikt for OAuth-gruppen i IETF, 31. mai 2026, teller 32 individuelle utkast. https://datatracker.ietf.org/meeting/interim-2026-oauth-03/materials/slides-interim-2026-oauth-03-sessa-ietf-individual-draft-analysis-00
- OpenID Foundation, «Identity Management for Agentic AI», 7. oktober 2025. https://openid.net/new-whitepaper-tackles-ai-agent-identity-challenges/
- Datatilsynet, 20. august 2026: «en økende mengde avviksmeldinger» om «tilfeldig, uønsket og ukontrollert bruk av KI-agenter i norske kommuner». https://www.datatilsynet.no/aktuelt/aktuelle-nyheter-2026/datatilsynet-pa-sikkerhetsfestivalen/
- KI-loven: ny høring høsten 2026. Reglene for høyrisiko-KI er utsatt til 2. desember 2027 og 2. august 2028. https://www.regjeringen.no/no/aktuelt/id3169693/
- Vi har ikke vurdert om noen Nav-agent blir høyrisiko etter KI-forordningen. Det må en jurist vurdere

Det som virker i dag (fra det tidligere lysbildet «I dag virker det for utviklere på egen maskin»):
- Verktøykatalogen på ki-utvikling.nav.no har agenter, skills, instruksjoner og MCP-servere tilpasset Nav. God praksis og guider ligger samme sted
- nav-pilot legger agentpakker i repoet. MCP-registeret har godkjente servere, og ukjente blokkeres
- Agentene kjører lokalt på utviklerens maskin. Det dekker ikke agenter som kjører som tjenester
- Besluttet: selvbetjeningen for Fleet ligger i my-copilot under /fleet, i lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice). Alle publiserte MCP-servere vises i en katalog for alle som er logget inn
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Trygge KI-agenter i Nav, som byggeklosser</h1>
<p class="subtitle">Fyller laget mellom appene og modellene. Erstatter verken Nais eller Nada <span class="chip green align-middle ml-2">Gjeldende retning</span></p>

::default::
<div class="goals">
  <div>
    <h3>Formål og plassering</h3>
    <p class="goal-big">Felles byggeklosser for agenter i interne Nais-apper og utviklerverktøy. Fleet bruker Nais der det passer og henter kontekst fra Nada.</p>
    <h3>Visjon: fire egenskaper <span class="chip amber align-middle ml-1">visjon</span></h3>
    <div class="goal-chips"><span>Selvbetjent</span><span>Automatiske rekkverk</span><span>Egen modelltilgang</span><span>Fullt innsyn</span></div>
  </div>
  <div>
    <h3>Grenser (ikke-mål)</h3>
    <div class="nogo"><span class="i-carbon-close-outline" /><strong>Aldri data om Navs brukere</strong></div>
    <div class="nogo"><span class="i-carbon-close-outline" /><strong>Drifte språkmodeller</strong></div>
    <div class="nogo"><span class="i-carbon-close-outline" /><strong>Tjenester for innbyggere</strong></div>
    <div class="nogo"><span class="i-carbon-close-outline" /><strong>Erstatte Nais eller eget rammeverk</strong></div>
  </div>
</div>
<p class="footnote tight">Teamet tar med egen modell (først Vertex AI) og eier agenten. Fleet leverer gateway, kontroll, kjøretid og innsyn.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Formål, suksessmål og ikke-mål er eierens retning. Den er ikke låst
- Målgruppen er team som vil sette en KI-agent i produksjon i interne Nais-apper og utviklerverktøy (VS Code, Copilot CLI, OpenCode, senere fleet-runtime)
- Laget mellom apper og modeller: tre plattformer som jobber sammen. Nais kjører apper, identitet og nettverk. Nada har data og domenekunnskap. nav-fleet fyller laget imellom. Rollene er vår beskrivelse og ikke avklart med Nais eller Nada
- Visjonen i fire egenskaper: selvbetjent (teamet endrer selv, alt logges), automatiske rekkverk (kvote, nødstopp og revisjon), egen modelltilgang (teamet tar med egen modell, først Vertex AI), og fullt innsyn (for teamet, eierne og revisorene)
- Grense: data om Navs brukere (innbyggere og saksdata) er aldri tillatt i Fleet. Bare åpne og interne data og syntetiske testdata
- Ikke-målene: vi drifter ikke språkmodeller, vi lager ikke tjenester for innbyggere, vi erstatter ikke Nais, og vi lager ikke et eget agentrammeverk (standard MCP-SDK, veiledning og maler)
- Suksessmål: antall team som tilbyr MCP-servere, antall agenter i produksjon, ingen alvorlige hendelser, og tiden fra idé til kjørende agent
- Selvbetjeningen ligger under /fleet på ki-utvikling.nav.no (lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice))
- Overgang: «Hva består Fleet av?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Fire moduler og MCP-servere fra teamene</h1>
<p class="subtitle">Appene kjører på Nais. Agentene kjører i fleet-runtime. Registeret viser hva som finnes</p>

::default::
<svg class="dg mod" viewBox="0 0 880 352" role="img" aria-label="Øverst Nais-apper som starter agentjobber, og utviklerverktøy som kaller verktøy. I midten nav-fleet med fire moduler: fleet-control med regler og jobb-API, fleet-runtime med sandkasser på eget GKE-cluster, fleet-gateway som håndhever hvert verktøykall, og under dem fleet-radar med innsyn og revisjon. Appene starter jobber i fleet-control, som sender dem til fleet-runtime. Agentene kaller verktøy gjennom fleet-gateway. Nederst registeret som er en offentlig lesekopi av fleet-control, teamets egen modell, og MCP-servere som teamene eier.">
  <defs><marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
  <g class="a-rise" style="--d: 0.1s; --dy: -12px">
    <rect x="0" y="2" width="300" height="48" rx="8" class="b"/>
    <text x="150" y="22" class="t" text-anchor="middle">Nais-apper</text>
    <text x="150" y="40" class="s" text-anchor="middle">starter agentjobber, f.eks. Aksel Studio</text>
  </g>
  <g class="a-rise" style="--d: 0.2s; --dy: -12px">
    <rect x="580" y="2" width="300" height="48" rx="8" class="b"/>
    <text x="730" y="22" class="t" text-anchor="middle">Utviklerverktøy</text>
    <text x="730" y="40" class="s" text-anchor="middle">VS Code, Copilot CLI og OpenCode</text>
  </g>
  <g class="a-fade" style="--d: 0.4s"><line x1="150" y1="50" x2="150" y2="105" class="a" marker-end="url(#ar2)"/>
  <text x="160" y="80" class="s">jobb-API</text></g>
  <g class="a-fade" style="--d: 0.7s"><line x1="730" y1="50" x2="730" y2="105" class="a" marker-end="url(#ar2)"/>
  <text x="740" y="80" class="s">verktøykall</text></g>
  <rect x="0" y="64" width="880" height="214" rx="10" class="p" style="fill-opacity: .55"/>
  <text x="440" y="86" class="h" text-anchor="middle">nav-fleet</text>
  <g class="a-rise" style="--d: 0.4s">
    <rect x="16" y="110" width="262" height="124" rx="8" class="b"/>
    <text x="147" y="134" class="t" text-anchor="middle">fleet-control</text>
    <text x="147" y="156" class="s" text-anchor="middle">servere, ruter, verktøy, agentprofiler</text>
    <text x="147" y="176" class="s" text-anchor="middle">jobb-API: jobb-ID inn, artefakt ut</text>
    <text x="147" y="196" class="s" text-anchor="middle">godkjenning og budsjett</text>
  </g>
  <g class="a-rise" style="--d: 0.55s">
    <rect x="309" y="110" width="262" height="124" rx="8" class="b"/>
    <text x="440" y="134" class="t" text-anchor="middle">fleet-runtime</text>
    <text x="440" y="156" class="s" text-anchor="middle">sandkasse per jobb, egen GKE</text>
    <text x="440" y="176" class="s" text-anchor="middle">stengt for trafikk ut</text>
    <text x="440" y="196" class="s" text-anchor="middle">nøkler legges på utenfor</text>
  </g>
  <g class="a-rise" style="--d: 0.7s">
    <rect x="602" y="110" width="262" height="124" rx="8" class="b"/>
    <text x="733" y="134" class="t" text-anchor="middle">fleet-gateway</text>
    <text x="733" y="156" class="s" text-anchor="middle">inngangen for alle verktøykall</text>
    <text x="733" y="176" class="s" text-anchor="middle">alle ruter fra fleet-control</text>
    <text x="733" y="196" class="s" text-anchor="middle">verktøyliste, kvote og nødstopp</text>
  </g>
  <g class="a-fade" style="--d: 0.55s"><line x1="278" y1="170" x2="304" y2="170" class="a" marker-end="url(#ar2)"/></g>
  <g class="a-fade" style="--d: 0.7s"><line x1="571" y1="170" x2="597" y2="170" class="a" marker-end="url(#ar2)"/></g>
  <g class="a-rise" style="--d: 0.85s">
    <rect x="16" y="242" width="848" height="28" rx="8" class="b"/>
    <image href="/icons/fleet/fleet-radar.svg?v=8" x="26" y="245" width="22" height="22"/>
    <text x="56" y="261" class="t" style="font-size: 13.5px">fleet-radar</text>
    <text x="150" y="261" class="s">innsyn og revisjon: hver jobb, hvert kall og hver endring, for teamet, eierne og revisorene</text>
  </g>
  <g class="a-fade" style="--d: 0.4s"><line x1="147" y1="278" x2="147" y2="295" class="a" marker-end="url(#ar2)"/></g>
  <g class="a-fade" style="--d: 0.55s"><line x1="440" y1="278" x2="440" y2="295" class="a" marker-end="url(#ar2)"/></g>
  <g class="a-fade" style="--d: 0.7s"><line x1="733" y1="278" x2="733" y2="295" class="a" marker-end="url(#ar2)"/></g>
  <rect x="0" y="300" width="290" height="50" rx="8" class="n"/>
  <text x="145" y="321" class="t" text-anchor="middle">Registeret</text>
  <text x="145" y="339" class="s" text-anchor="middle">offentlig lesekopi av fleet-control</text>
  <rect x="300" y="300" width="280" height="50" rx="8" class="q"/>
  <text x="440" y="321" class="t" text-anchor="middle">Teamets egen modell</text>
  <text x="440" y="339" class="s" text-anchor="middle">Vertex AI først</text>
  <rect x="590" y="300" width="290" height="50" rx="8" class="n"/>
  <text x="735" y="321" class="t" text-anchor="middle">MCP-servere</text>
  <text x="735" y="339" class="s" text-anchor="middle">teamene eier verktøy, data og risiko</text>
</svg>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
Overgang: «Hvorfor kjører agentene ikke på Nais?»

- fleet-control er eneste kilde for servere, ruter, verktøy og agentprofiler. Appen starter en agentkjøring gjennom et asynkront jobb-API og får en jobb-ID. Resultatet kommer som et artefakt. fleet-runtime bare utfører
- fleet-runtime er en sandkasse for agentkjøringer på eget GKE-cluster. Team tar med enten konfigurasjon for et standard agentoppsett eller sitt eget containerimage. Profilen avgjør om kjøringen er kort og uten tilstand eller en lang økt
- fleet-gateway håndhever per kall: token per MCP-server, verktøyliste, hash-låsing av verktøy, kvote og nødstopp, og reviderer hvert kall
- fleet-radar er innsyn og revisjon: hver jobb, hvert verktøykall og hver endring i fleet-control, samlet med trace-ID. Teamet, eierne og revisorene ser det samme. Ikonet er radaren
- Registeret er en offentlig lesekopi av fleet-control
- MCP-servere: teamene eier verktøyene, dataene og risikoen bak dem
- Besluttet: fleet-gateway i produksjon henter alle ruter fra fleet-control ved lansering. En rute er bare adressen til en MCP-server
- Identitet i dag: fleet-gateway bytter til et nytt token per MCP-server (OBO), så tokenet til verktøyet gjelder bare den MCP-serveren. Agenten kan aldri mer enn brukeren, og modellen ser aldri tokenet. Nais STS som utsteder og egen agentidentitet for agenter uten bruker vurderes, men er ikke med i fase 1
- Det enkle tilfellet er også med: en Nais-app med et standard MCP-SDK kaller ett eller to verktøy gjennom fleet-gateway, uten fleet-runtime
- Vi lager ikke eget SDK eller agentrammeverk. Vi gir veiledning og maler
- Status: fleet-gateway, fleet-control og selvbetjeningen under /fleet kjører i lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice). fleet-runtime er ikke bygget (visjon)
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">fleet-runtime kjører i vårt eget GKE-cluster</h1>
<p class="subtitle">Agentkode holdes unna Navs apper <span class="chip green align-middle ml-2">Besluttet: eget cluster</span> <span class="chip slate align-middle ml-1">visjon</span></p>

::default::
<div class="rt4">
<svg class="dg rt-nais" viewBox="0 0 380 300" preserveAspectRatio="xMaxYMid meet" role="img" aria-label="Nais til venstre med Nais-apper, fleet-control og fleet-gateway-runtime. Begge har en offentlig ingress på kanten av Nais som bare tar imot maskin-til-maskin-kall. Alle pilene kommer fra fleet-runtime til høyre: den henter kommandoer og sender status til fleet-control, og kaller MCP-servere gjennom fleet-gateway-runtime. Den siste veien er under utprøving og et forslag.">
  <defs><marker id="ar6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
  <rect x="0" y="0" width="220" height="300" rx="10" class="n"/>
  <text x="110" y="28" class="h" text-anchor="middle">Nais</text>
  <rect x="20" y="42" width="176" height="34" rx="8" class="b"/>
  <text x="108" y="64" class="s" text-anchor="middle">Nais-apper</text>
  <line x1="108" y1="76" x2="108" y2="97" class="a" marker-end="url(#ar6)"/>
  <rect x="20" y="100" width="176" height="62" rx="8" class="p"/>
  <text x="108" y="137" class="t" text-anchor="middle">fleet-control</text>
  <line x1="214" y1="131" x2="199" y2="131" class="a" marker-end="url(#ar6)"/>
  <rect x="214" y="104" width="12" height="54" rx="3" class="w"/>
  <rect x="20" y="196" width="176" height="62" rx="8" class="b" style="stroke-dasharray: 5 4"/>
  <text x="108" y="224" class="t" text-anchor="middle" style="font-size: 12.5px">fleet-gateway-runtime</text>
  <text x="108" y="243" class="s" text-anchor="middle">til MCP-servere</text>
  <line x1="214" y1="227" x2="199" y2="227" class="a" marker-end="url(#ar6)"/>
  <rect x="214" y="200" width="12" height="54" rx="3" class="w"/>
  <text x="303" y="84" class="s x" text-anchor="middle">ingress, bare M2M</text>
  <text x="303" y="111" class="s" text-anchor="middle">henter kommandoer</text>
  <line x1="380" y1="118" x2="230" y2="118" class="a" marker-end="url(#ar6)"/>
  <text x="303" y="139" class="s" text-anchor="middle">sender status</text>
  <line x1="380" y1="146" x2="230" y2="146" class="a" marker-end="url(#ar6)"/>
  <text x="303" y="220" class="s" text-anchor="middle">verktøykall</text>
  <line x1="380" y1="227" x2="230" y2="227" class="a" marker-end="url(#ar6)" style="stroke-dasharray: 5 4"/>
  <text x="303" y="250" class="s x" text-anchor="middle">utprøving · forslag</text>
</svg>
<FleetRuntimeDemo />
</div>
<div class="rt-points">
  <p><b>Eget cluster:</b> Nais vil ikke ha agentsandkasser. Root, CRD-er og isolasjon peker samme vei.</p>
  <p><b>Agent Substrate (forslag)</b> med en egen grense per jobb. Ingen trafikk ut, nøkler utenfor sandkassen.</p>
  <p><b>Runtime tar alltid kontakt:</b> med fleet-control, og med MCP-servere gjennom fleet-gateway-runtime. Team copilot drifter clusteret.</p>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Detaljer: isolasjon med gVisor eller microVM. fleet-control har en offentlig ingress som bare tar imot maskin-til-maskin-kall. fleet-runtime henter kommandoer og sender status og artefakter tilbake
- Animasjonen er tilpasset fra demoen på nettsiden til agent-substrate/substrate (Apache-2.0). Jobbene og tallene er oppdiktet
- Besluttet: fleet-runtime kjører i vårt eget GKE-cluster. Forslag: Agent Substrate, med agent-sandbox som reserve. Valget venter på utprøvingen. Så sier produkteieren ja eller nei
- Trafikk går begge veier (besluttet): runtime kaller også MCP-servere gjennom sin egen Nais-app, fleet-gateway-runtime, med offentlig ingress og bare Entra M2M. Selve løsningen er under utprøving og et forslag. Den krever ROS og en gjennomgang med Digital sikkerhet før produksjon
- Hovedgrunnen er at Nais ikke vil ha det i sine clustere. Behovene for isolasjon peker samme vei
- Grense per jobb: hver jobb er isolert fra de andre og ryddes bort når den er ferdig. Teknisk blir det ett namespace per jobb
- Nettverket: fleet-control kjører på Nais. Trafikk mellom fleet-control og fleet-runtime går gjennom en offentlig ingress som bare tar imot maskin-til-maskin-kall. fleet-runtime henter kommandoer fra fleet-control, så fleet-control trenger ikke å nå inn i clusteret
- Dokumenterte alternativer, ikke valgt: Pub/Sub som kø mellom dem, et WireGuard-mesh (bare hvis vi drifter det selv) og peering via et nettverkshub
- Vi eier hele clusteret: oppgradering, hendelser og kapasitet. Det står under åpne spørsmål
- Status: fleet-runtime er ikke bygget (visjon). Valg av sandkasseløsning venter på utprøvingen, så sier produkteieren ja eller nei
- Overgang: «Hvordan går et verktøykall fra agenten til MCP-serveren?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Slik henger det sammen</h1>
<p class="subtitle">Fra app i Nais til MCP-servere, gjennom fleet-gateway</p>

::default::
<svg class="dg" viewBox="0 0 880 270" role="img" aria-label="Visjon: Teamets app i Nais starter en jobb for en agent i fleet-runtime. Hver jobb får en egen sandkasse, og agenten bruker teamets modell, for eksempel Vertex AI. Agenten gjør verktøykall gjennom gatewayen. fleet-control gir gatewayen ruter og godkjenninger. Gatewayen sjekker verktøylisten, logger hvert kall og sender det til team A eller team B sin MCP-server. Hver server tar bare imot trafikk fra fleet-gateway. Gatewayen og MCP-serverne kjører i dag.">
  <defs><marker id="ar-app-mcp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
  <rect x="2" y="126" width="114" height="98" rx="8" class="n"/>
  <text x="59" y="168" class="t" text-anchor="middle">App i Nais</text>
  <text x="59" y="190" class="s" text-anchor="middle">teamets app</text>

  <rect x="133" y="119" width="58" height="22" rx="11" fill="var(--nais-surface)" stroke="var(--nais-border)"/>
  <text x="162" y="134" class="s" font-weight="600" text-anchor="middle">visjon</text>
  <text x="162" y="164" class="s" text-anchor="middle">starter jobb</text>
  <line x1="116" y1="175" x2="205" y2="175" class="a" marker-end="url(#ar-app-mcp)"/>

  <rect x="208" y="126" width="170" height="98" rx="8" class="p"/>
  <text x="293" y="153" class="t" text-anchor="middle" style="font-size: 14px">Agent i fleet-runtime</text>
  <text x="293" y="176" class="s" text-anchor="middle">sandkasse per jobb</text>
  <text x="293" y="195" class="s" text-anchor="middle">teamets egen modell,</text>
  <text x="293" y="211" class="s" text-anchor="middle">f.eks. Vertex AI</text>

  <text x="446" y="146" class="s" text-anchor="middle"><tspan x="446">verktøykall</tspan></text>
  <line x1="378" y1="175" x2="511" y2="175" class="a" marker-end="url(#ar-app-mcp)"/>

  <rect x="514" y="12" width="160" height="48" rx="8" class="b"/>
  <text x="594" y="41" class="t" text-anchor="middle">fleet-control</text>
  <line x1="594" y1="60" x2="594" y2="123" class="a" stroke-dasharray="5 4" marker-end="url(#ar-app-mcp)"/>
  <text x="583" y="96" class="s" text-anchor="end">ruter og godkjenninger</text>

  <rect x="514" y="126" width="160" height="98" rx="8" class="p"/>
  <text x="594" y="153" class="t" text-anchor="middle">fleet-gateway</text>
  <text x="594" y="177" class="s" text-anchor="middle">sjekker verktøylisten</text>
  <image href="/icons/fleet/fleet-radar.svg?v=8" x="533" y="187" width="20" height="20"/>
  <text x="559" y="202" class="s">logger hvert kall</text>

  <rect x="662" y="107" width="54" height="22" rx="11" fill="#ecfdf5"/>
  <text x="689" y="122" class="s" style="fill: #047857" font-weight="600" text-anchor="middle">kjører</text>
  <path d="M674 175H689V135H730" class="a" marker-end="url(#ar-app-mcp)"/>
  <path d="M689 175V229H730" class="a" marker-end="url(#ar-app-mcp)"/>

  <g>
    <rect x="716" y="88" width="162" height="80" rx="8" class="q"/>
    <text x="797" y="105" class="s" text-anchor="middle" style="font-size: 9.75px">accessPolicy: bare fleet-gateway</text>
    <rect x="733" y="112" width="128" height="46" rx="8" class="b"/>
    <text x="797" y="132" class="t" text-anchor="middle">MCP-server</text>
    <text x="797" y="149" class="s" text-anchor="middle">team A</text>
  </g>
  <g transform="translate(0 94)">
    <rect x="716" y="88" width="162" height="80" rx="8" class="q"/>
    <text x="797" y="105" class="s" text-anchor="middle" style="font-size: 9.75px">accessPolicy: bare fleet-gateway</text>
    <rect x="733" y="112" width="128" height="46" rx="8" class="b"/>
    <text x="797" y="132" class="t" text-anchor="middle">MCP-server</text>
    <text x="797" y="149" class="s" text-anchor="middle">team B</text>
  </g>
</svg>
<p class="footnote tight">Klienter i dag: VS Code, Copilot CLI og OpenCode <span class="chip green align-middle ml-1">kjører</span></p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
Overgang: «Hvem har ansvaret for det agenten gjør?»

- Teamets app i Nais starter en jobb i fleet-runtime. fleet-runtime er visjon og er ikke bygget ennå.
- Hver jobb får sin egen sandkasse. Agenten bruker teamets egen modell, for eksempel Vertex AI.
- Agenten gjør verktøykall gjennom gatewayen. Forslaget er at jobbene i fleet-runtime går gjennom en egen app, fleet-gateway-runtime, med Entra M2M. I dag kaller klientene fleet-gateway med brukerens innlogging. Gatewayen får ruter og godkjenninger fra fleet-control, sjekker verktøylisten og logger hvert kall.
- Gatewayen sender kallet til riktig MCP-server. Hvert team eier sin server og slipper bare inn trafikk fra fleet-gateway via accessPolicy.
- fleet-gateway og MCP-serverne kjører i dag. Klientene er VS Code, Copilot CLI og OpenCode.
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Teamet eier agenten. Fleet eier byggeklossene</h1>
<p class="subtitle">Fleet tar ingen juridiske beslutninger på vegne av teamene <span class="chip green align-middle ml-2">Gjeldende styringsmodell</span></p>

::default::
<div class="two">
  <div class="feature-card">
    <h3>Produktteamet</h3>
    <p>Eier agenten, formålet og det agenten gjør. Har risikovurderingen (ROS). Teamets risikoeier eier risikoen som en del av produktet.</p>
  </div>
  <div class="feature-card purple">
    <h3>Fleet</h3>
    <p>Eier plattformen: byggeklossene og kontrollene som håndhever reglene. Tar ingen juridiske beslutninger.</p>
  </div>
</div>
<p class="footnote">Den som eier et verktøy eller data, bestemmer tilgangen til sitt eget API, slik som når ett produkt bruker data fra et annet produkts API i dag. Samme mønster, ikke noe nytt.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Én linje å ta med: teamet som bruker agenten, eier den og det den gjør. Fleet leverer byggeklosser og kontroller
- Dette står i styringsmodellen for Fleet. Den er gjeldende retning, ikke låst
- Teamet publiserer egne endringer med en gang, og alt logges. Endringer som gir mer tilgang (nytt verktøy, høyere risiko, ny datakategori eller endret ROS) går til team copilot for godkjenning. ROS dekker ansattdata og interne data; data om Navs brukere er aldri tillatt i Fleet
- Eierteamet til MCP-serveren har ROS for serveren og bestemmer datakategorien: Åpne data, Interne data og Fortrolige data (besluttet). Strengt fortrolig er ikke tillatt ennå
- Fleet, det vil si team copilot, drifter plattformen og eier rekkverkene. Fleet tar ikke juridiske beslutninger og har ikke ansvaret for det agenten gjør
- Nav er behandlingsansvarlig. Vi skriver derfor «teamet har ansvaret for tjenesten», ikke «behandlingsansvar». Ordlyden bør sjekkes med en jurist
- Styring (besluttet): endringer som gir mer tilgang, godkjennes av team copilot. Andre endringer publiseres med en gang og logges. Eierteamet bestemmer hvilke konsumenter (agentprofiler) som får tilgang, som accessPolicy.inbound i Nais. Eierteamet eller plattformteamet kan stoppe en MCP-server. Tilbaketrekking og nødbryter som også stopper kjørende jobber er under arbeid. Eiere og revisorer (ledelsen, sikkerhet og internrevisjonen) ser revisjon og rapporter for sine team
- Samme tanke som i Nais: teamene eier sine egne objekter og godkjenner selv. Plattformteamet godkjenner ikke hver endring
- Risikoen styres per verktøy: lesing, skriving, eksterne kall og kjøring på vertsmaskinen. Det avgjør hvem som godkjenner, og oppdatering av ROS
- Et endret verktøy fjernes automatisk til det er godkjent på nytt
- Eiere og revisorer setter ikke egne regler, men leser revisjonsspor og rapporter for teamene de har ansvar for
- Hver fase i veikartet har egne krav til etterlevelse før den regnes som ferdig
- Overgang: «Hvordan ser dette ut for et team i praksis?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Teamet ser sine MCP-servere først</h1>
<p class="subtitle">Selvbetjening under /fleet. Lukket pilot i prod siden 25. november <span class="chip green align-middle ml-2">kjører</span></p>

::default::
<BrowserWindow url="ki-utvikling.nav.no/fleet" class="fl-win" role="img" aria-label="Teamoversikten i Fleet for team-eksempel i lukket pilot i prod. Til venstre velger du team, og menyen har Oversikt, MCP-servere, Katalog og Registrer MCP-server. Et kort forklarer kort hvordan MCP-servere og agentprofiler virker. Under står en agentprofil som venter på tilgang, med knappen Gi tilgang, og en tabell med teamets to MCP-servere.">
  <div class="fl-grid">
    <nav class="fl-side">
      <small>Team</small>
      <span class="fl-pick">team-eksempel ▾</span>
      <span class="on">Oversikt</span><span>MCP-servere</span>
      <small>For alle team</small>
      <span>Katalog</span><span>Registrer MCP-server</span>
    </nav>
    <main class="fl-main">
      <div class="fl-head"><h4>team-eksempel</h4><u>Registrer en MCP-server</u></div>
      <div class="fl-kort"><b>Kort fortalt</b> Teamet registrerer en MCP-server. Gir den mer tilgang, godkjenner team copilot. Da får den en rute i fleet-gateway, <code>/mcp/team/navn</code>. En agentprofil skal bestemme hvilke verktøy en app får bruke, på vegne av en innlogget bruker. Det håndheves i neste steg.</div>
      <div class="fl-card w"><b>Til godkjenning</b>
        <table class="fl-tab"><tr><th>Agentprofil</th><th>MCP-server</th><th>Verktøy</th><th></th></tr>
        <tr><td>team-saksflyt/studio</td><td>kodeverk</td><td>sok_kode</td><td class="n"><span class="fl-btn">Gi tilgang</span></td></tr></table>
      </div>
      <table class="fl-tab">
        <tr><th>MCP-server</th><th>Status</th><th>Publisert versjon</th></tr>
        <tr><td><b>kodeverk</b><i class="fl-dc">Åpne data</i></td><td><span class="fl-tag w">Ny versjon venter</span></td><td>3</td></tr>
        <tr><td><b>oppslag</b><i class="fl-dc">Interne data</i></td><td><span class="fl-tag ok">Publisert</span></td><td>1</td></tr>
      </table>
      <p class="fl-note">Publiserte MCP-servere står i katalogen for alle som er logget inn. Andre team ber eierteamet om tilgang der.</p>
    </main>
  </div>
</BrowserWindow>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Besluttet: selvbetjeningen ligger i my-copilot under /fleet. Du velger team først, som i Nais Console, og siden husker teamet til neste gang
- Sidene kjører i lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice). Teamene og dataene på sliden er oppdiktet
- Oversikten viser hva som venter på teamet: agentprofiler som vil bruke en MCP-server, med «Gi tilgang»
- Besluttet: alle publiserte MCP-servere står i en katalog for alle som er logget inn, med søk og filter på datakategori. Andre team ber eierteamet om tilgang
- Registrering skjer i seks steg: navn, app fra teamets Nais-apper, adresse, verktøy, datakategori, se over og send inn
- Besluttet: datakategoriene er Åpne data, Interne data og Fortrolige data. Strengt fortrolig er ikke tillatt ennå
- Ikke bygget ennå: verktøyene hentes ikke automatisk, og bruksstatistikk blir en lenke til Grafana
- Overgang: «Hva skjer når noen endrer en MCP-server?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Mer tilgang krever godkjenning fra team copilot</h1>
<p class="subtitle">Lukket pilot i prod siden 25. november. Alt logges <span class="chip green align-middle ml-2">kjører</span></p>

::default::
<BrowserWindow url="ki-utvikling.nav.no/fleet/mcp-servere/team-eksempel/kodeverk" class="fl-win fl-short" role="img" aria-label="Siden for MCP-serveren kodeverk i lukket pilot i prod. Versjon 4 legger til et verktøy og venter på godkjenning fra team copilot. Til høyre ligger kodebiten fra nais.yaml som slipper inn fleet-gateway. Nederst kan teamet trekke tilbake MCP-serveren, og en boks forklarer hva teamet gjør hvis MCP-serveren har et problem.">
  <div class="fl-grid">
    <nav class="fl-side">
      <small>Team</small>
      <span class="fl-pick">team-eksempel ▾</span>
      <span>Oversikt</span><span class="on">MCP-servere</span>
      <small>For alle team</small>
      <span>Katalog</span><span>Registrer MCP-server</span>
    </nav>
    <main class="fl-main">
      <div class="fl-head"><h4>kodeverk <span class="fl-tag ok">Publisert</span></h4></div>
      <p class="fl-meta"><code>/mcp/team-eksempel/kodeverk</code> · Eierteam: team-eksempel · <i class="fl-dc">Åpne data</i></p>
      <div class="fl-two">
        <div class="fl-card w">
          <b>Versjon 4 venter på godkjenning</b>
          <p>Versjon 4 legger til et nytt verktøy. Det gir mer tilgang, så team copilot må godkjenne den før den gjelder.</p>
          <div class="fl-btns"><span class="off">Venter på team copilot</span></div>
          <p class="fl-why">Endringer som ikke gir mer tilgang, publiseres med en gang.</p>
        </div>
        <div class="fl-card">
          <b>Slipp inn fleet-gateway</b>
          <pre class="fl-code">spec:
  accessPolicy:
    inbound:
      rules:
        - application: fleet-gateway</pre>
          <p class="fl-why">Mangler regelen, svarer fleet-gateway med feil når agentene kaller verktøyene.</p>
        </div>
      </div>
      <div class="fl-stop"><b>Har MCP-serveren et problem?</b><span>Trekk den tilbake, så kan ingen bruke den. Er feilen i appen, ruller dere den tilbake i Nais. Haster det for alle, bruker plattformteamet nødstopp.</span><u class="red">Trekk tilbake</u></div>
    </main>
  </div>
</BrowserWindow>
<p class="fl-api"><span class="chip green">kjører</span> Skills og MCP Apps blokkeres til de er godkjent. <span class="chip green ml-1">kjører</span> Hvert kall logges med bruker, klient, verktøy og utfall. <span class="chip amber ml-1">neste</span> Fullt innsyn per jobb for team, eiere og revisorer i <code>fleet-radar</code>.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Besluttet: alle team kan sende inn. Endringer som gir mer tilgang (nytt verktøy, høyere risiko, ny datakategori eller endret ROS), godkjennes av team copilot. Andre endringer publiseres med en gang. Alt logges
- Sliden viser siden for eierteamet mens versjon 4 venter på team copilot, fordi den legger til et verktøy. Data er oppdiktet. Kjører i lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice)
- Siden gir kodebiten til nais.yaml som slipper inn fleet-gateway. Fleet kan ikke sjekke dette selv ennå
- Skills og MCP Apps: gatewayen blokkerer Skills og MCP Apps til de er godkjent. MCP Apps låses på digest, mens Skills alltid henter nyeste godkjente versjon
- Innsyn og revisjon: i dag logger fleet-gateway hvert verktøykall med bruker, klient, verktøy og utfall. Neste steg er fleet-radar med fullt innsyn per agentjobb (hvem som spurte, fra hvilken app, hvilken agent og profil, hvert modell- og verktøykall, hvilke regler som ble sjekket, hvem som godkjente, én trace-ID gjennom hele jobben). Teamet, eierne og revisorene ser det samme. Om innholdet i prompter og svar skal lagres, er ikke bestemt
- Eierteamet kan trekke tilbake en MCP-server uten godkjenning fra andre. Er feilen i koden, ruller teamet tilbake appen i Nais. Plattformteamet har nødstopp i fleet-gateway
- Overgang: «Hvordan går veien fra registrering i /fleet til første kall?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Fra registrering til første kall</h1>
<span class="chip green">kjører</span>

::default::
<div class="my-auto">
  <svg class="dg" viewBox="0 0 880 118" role="img" aria-label="Fem steg: Teamet registrerer MCP-serveren i /fleet, fleet-control vurderer endringen, fleet-gateway henter ruten, nais.yaml slipper inn gatewayen, og klienten kaller.">
    <defs><marker id="registration-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
    <g text-anchor="middle">
      <g>
        <rect x="0" y="4" width="156" height="110" rx="8" class="b"/>
        <text x="78" y="34" class="s">1</text>
        <text x="78" y="64" class="t">/fleet</text>
        <text x="78" y="88" class="s">Registrering</text>
      </g>
      <g transform="translate(181 0)">
        <rect x="0" y="4" width="156" height="110" rx="8" class="p"/>
        <text x="78" y="34" class="s">2</text>
        <text x="78" y="64" class="t">fleet-control</text>
        <text x="78" y="88" class="s">Vurderer</text>
      </g>
      <g transform="translate(362 0)">
        <rect x="0" y="4" width="156" height="110" rx="8" class="p"/>
        <text x="78" y="34" class="s">3</text>
        <text x="78" y="64" class="t">fleet-gateway</text>
        <text x="78" y="88" class="s">Henter rute</text>
      </g>
      <g transform="translate(543 0)">
        <rect x="0" y="4" width="156" height="110" rx="8" class="n"/>
        <text x="78" y="34" class="s">4</text>
        <text x="78" y="64" class="t">nais.yaml</text>
        <text x="78" y="88" class="s">Slipper inn</text>
      </g>
      <g transform="translate(724 0)">
        <rect x="0" y="4" width="156" height="110" rx="8" class="b"/>
        <text x="78" y="34" class="s">5</text>
        <text x="78" y="64" class="t">Klient</text>
        <text x="78" y="88" class="s">Kaller</text>
      </g>
    </g>
    <path d="M157 59H177" class="a" marker-end="url(#registration-arrow)"/>
    <path d="M338 59H358" class="a" marker-end="url(#registration-arrow)"/>
    <path d="M519 59H539" class="a" marker-end="url(#registration-arrow)"/>
    <path d="M700 59H720" class="a" marker-end="url(#registration-arrow)"/>
  </svg>
  <div class="mt-8 flex justify-center gap-6 text-sm">
    <span><span class="chip green mr-1">kjører</span> Klienter</span>
    <span><span class="chip green mr-1">kjører</span> Tilbaketrekking</span>
    <span><span class="chip amber mr-1">neste</span> Kallregler</span>
    <span><span class="chip slate mr-1">visjon</span> fleet-runtime</span>
  </div>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Slik kommer et team i gang i lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice)
- 1: Teamet registrerer en ny MCP-server i selvbetjeningen under /fleet med navn, app, adresse, verktøy og datakategori. De fem stegene leder fram til et godkjent verktøykall
- 2: fleet-control vurderer endringen. Endringer som gir mer tilgang, går til team copilot for godkjenning. Andre publiseres med en gang
- 3: fleet-gateway henter godkjente ruter (/mcp/<team>/<navn>) fra fleet-control
- 4: Teamet legger inn fleet-gateway i accessPolicy.inbound i nais.yaml for appen sin
- 5 (kjører): VS Code, Copilot CLI og OpenCode kan kalle gatewayen med brukerens innlogging. Gatewayen sjekker verktøylisten og logger hvert kall. Jobber i fleet-runtime er en visjon
- Kjører: Trekker teamet tilbake serveren i /fleet, forsvinner ruten fra gatewayen
- Neste: egne regler per verktøykall og agentprofil i gatewayen
- Overgang: «Hva hindrer agenten i å bare gi seg selv tilgang?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Agenten kan ikke gi seg selv tilgang</h1>

::default::
<div class="two mx-auto my-auto w-full max-w-3xl">
  <section class="feature-card green" aria-label="Tilgang i dag">
    <h3>I dag</h3>
    <dl class="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3">
      <dt>Eierteamets medlemmer</dt><dd><span class="chip green">kjører</span></dd>
      <dt>Bare fleet-gateway</dt><dd><span class="chip green">kjører</span></dd>
      <dt>Brukerrettigheter</dt><dd><span class="chip green">kjører</span></dd>
      <dt>Godkjenning: team copilot</dt><dd><span class="chip green">kjører</span></dd>
    </dl>
  </section>
  <section class="feature-card amber" aria-label="Planlagte tilgangssperrer">
    <h3>Planlagt</h3>
    <dl class="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3">
      <dt>Agentprofiler</dt><dd><span class="chip amber">neste</span></dd>
      <dt>Egen agentidentitet</dt><dd><span class="chip amber">neste</span></dd>
      <dt>Profilsjekk per kall</dt><dd><span class="chip amber">neste</span></dd>
      <dt>Trafikksperre</dt><dd><span class="chip amber">neste</span></dd>
      <dt>Nødbryter</dt><dd><span class="chip amber whitespace-nowrap">under arbeid</span></dd>
    </dl>
  </section>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Spørsmålet vi får: hva hindrer agenten i å bare gjøre kallet selv, før eierteamet har gitt tilgang?
- Bare en person på eierteamet kan registrere eller endre MCP-servere. fleet-control krever et personlig token med medlemskap i teamet. Apptokener får 401, og agenter og apper blir avvist. Agentprofiler er ikke i bruk i produksjon ennå
- Ingen omvei: MCP-serverne godtar bare tokener utstedt for fleet-gateway, med en innlogget person. accessPolicy.inbound slipper bare inn fleet-gateway. Begge deler kjører i produksjon
- I dag kjenner fleet-gateway bare brukeren. Den logger inn personen og bytter tokenet (OBO) for hver MCP-server. En agent i VS Code, Copilot CLI eller OpenCode har derfor brukerens egne rettigheter, ikke flere. MCP-serveren ser brukerens identitet og håndhever rettighetene selv
- Bare mennesker godkjenner. Endringer som gir mer tilgang, og endringer i datakategori eller ROS, går i prod til godkjenning hos team copilot (plattformteamet). Det kjører i lukket pilot i prod siden 25. november. /fleet krever Nav-innlogging, og fleet-gateway krever naisdevice
- Under arbeid: tilbaketrekking og nødbryter som også stopper kjørende jobber
- Neste: Bare personer på eierteamet skal kunne opprette agentprofiler og gi tilgang. Agenten får en identitet atskilt fra brukeren, og fleet-gateway sjekker agentprofilen for hvert verktøykall. I produksjon skal fleet-runtime stenge all trafikk ut unntatt til fleet-gateway. Dette er ikke bygget ennå
- Overgang: «Hva når agenten forbereder noe viktig, som et etterlevelsesvar eller en PR?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Agenten foreslår, mennesket bestemmer</h1>
<span class="chip amber">eksempel</span>

::default::
<div class="mx-auto my-auto w-full max-w-3xl">
  <svg class="dg" viewBox="0 0 760 155" role="img" aria-label="Agenten leverer et forslag i løsningen. Brukeren ser forslaget og kildene og tar beslutningen i løsningen med egen innlogging.">
    <defs><marker id="decision-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
    <rect x="0" y="51" width="184" height="100" rx="8" class="b"/>
    <rect x="226" y="4" width="534" height="147" rx="10" class="p"/>
    <rect x="242" y="51" width="230" height="84" rx="8" class="b"/>
    <rect x="514" y="51" width="230" height="84" rx="8" class="w"/>
    <g text-anchor="middle">
      <text x="92" y="94" class="h">Agent</text>
      <text x="92" y="118" class="s">Utkast</text>
      <text x="493" y="34" class="h">I løsningen</text>
      <text x="357" y="88" class="h">Forslag</text>
      <text x="357" y="111" class="s">Kilder og innhold</text>
      <text x="629" y="88" class="h">Brukerens beslutning</text>
      <text x="629" y="111" class="s">Egen innlogging</text>
    </g>
    <path d="M185 93H237" class="a" marker-end="url(#decision-arrow)"/>
    <path d="M473 93H509" class="a" marker-end="url(#decision-arrow)"/>
  </svg>
  <div class="mt-8 flex justify-center gap-8 text-sm">
    <span><span class="chip amber mr-1">neste</span> MCP: lesing og forslag</span>
    <span><span class="chip amber mr-1">neste</span> Ingen godkjenning via gateway</span>
  </div>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Spørsmålet: hvordan sikrer vi at et menneske faktisk har bestemt, når agenten har gjort forarbeidet, for eksempel for et svar i Støtte til etterlevelse eller en PR?
- Agenten lager et forslag. Brukeren åpner forslaget i løsningen og ser kildene og nøyaktig hva agenten foreslår. Brukeren bestemmer i løsningens eget skjermbilde, med egen innlogging og vanlige regler for godkjenning. Kallet går direkte fra brukeren til løsningen, utenom agenten
- Alt som går gjennom fleet-gateway, er agenttrafikk. Tokenet viser hvilken app som ber om tilgang, og det kan ikke forfalskes. Løsningen kan derfor avvise godkjenninger som kommer via gatewayen
- Neste: Løsningen avviser godkjenninger via fleet-gateway. MCP-serveren registrerer bare verktøy som leser eller foreslår for denne ruten, og fleet-gateway slipper bare gjennom dem. Gatewayen kan skjule og avvise verktøy over «Foreslår». Andre ruter beholder verktøy som endrer, med spørsmål til brukeren først, og ber om smale rettigheter per rute i stedet for alt
- Forslaget lagres med ID og kontrollsum. Revisjonen kobler forslaget til agentøkten som laget det
- Status: risikoklasser per verktøy finnes i Fleet i dag, men styrer bare godkjenning. Sperrene på sliden er neste steg
- Grense: data om Navs brukere (innbyggere og saksdata) er aldri tillatt i Fleet
- Overgang: «Hvor står vi i dag, og hvordan tar vi dette videre?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Status og veikart</h1>
<p class="subtitle !opacity-100">Lukket pilot i prod siden 25. november</p>

::default::
<div class="relative my-auto text-center">
  <div class="absolute inset-x-1/10 top-[9px] border-t-2 border-slate-300" aria-hidden="true"></div>
  <ol class="grid grid-cols-5 list-none !m-0 !p-0" aria-label="Veikartets fem faser">
    <li class="z-1 flex flex-col items-center gap-2 !m-0 !leading-normal">
      <span class="pin" aria-label="Fase 1">1</span>
      <h3 class="!m-0 !text-base">Gateway og register</h3>
      <span class="chip green">kjører</span>
      <span class="text-xs">MCP-servere <span class="chip green">kjører</span></span>
    </li>
    <li class="z-1 flex flex-col items-center gap-2 !m-0 !leading-normal">
      <span class="pin" aria-label="Fase 2">2</span>
      <h3 class="!m-0 !text-base">fleet-control</h3>
      <span class="text-xs">Selvbetjening <span class="chip green">kjører</span></span>
      <span class="text-xs">Regler per kall <span class="chip amber">neste</span></span>
      <span class="text-xs">Nødbryter <span class="chip amber">under arbeid</span></span>
    </li>
    <li class="z-1 flex flex-col items-center gap-2 !m-0 !leading-normal">
      <span class="pin" aria-label="Fase 3">3</span>
      <h3 class="!m-0 !text-base">Identitet</h3>
      <span class="chip amber">neste</span>
      <span class="text-xs">Agentprofiler <span class="chip amber">neste</span></span>
    </li>
    <li class="z-1 flex flex-col items-center gap-2 !m-0 !leading-normal">
      <span class="pin" aria-label="Fase 4">4</span>
      <h3 class="!m-0 !text-base">fleet-runtime</h3>
      <span class="chip slate">visjon</span>
      <span class="text-xs">GKE-cluster <span class="chip slate">visjon</span></span>
    </li>
    <li class="z-1 flex flex-col items-center gap-2 !m-0 !leading-normal">
      <span class="pin" aria-label="Fase 5">5</span>
      <h3 class="!m-0 !text-base">Bredere bruk</h3>
      <span class="chip slate">visjon</span>
    </li>
  </ol>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Status: fleet-gateway, fleet-control og selvbetjeningen under /fleet kjører i lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice)
- Kjører: MCP-servere for Dolly, kodeverk og teamkatalogen, og det offentlige registeret
- Under arbeid: tilbaketrekking og nødbryter som også stopper kjørende jobber
- Vi krabber før vi går: først to–tre pilotteam med interne verktøy (som Aksel Studio, VS Code, Copilot CLI og OpenCode), deretter selvbetjent for alle produktteam, og på sikt hele seksjoner og hele Nav. Vi går videre først når vi har sett verdien i steget før
- Fem faser, hver med krav før neste (kan overlappe, ingen datoer):
  - Fase 1 (kjører): gateway og register i prod med revisjon av hvert kall; gjenstår kvote som tåler omstart og felles hendelsesrutine
  - Fase 2: fleet-control med selvbetjening og godkjenning (kjører), regler per kall (neste) og fleet-radar med innsyn for eiere og revisorer
  - Fase 3 (neste): målbilde for identitet med Nais, to–tre pilotteam (f.eks. Aksel Studio) og første agentprofil (f.eks. studio-api mot Dolly)
  - Fase 4 (visjon): fleet-runtime på eget GKE-cluster er ikke bygget. Målet er en sandkasse per jobb for alle produktteam. Migrering av eldre systemer er et eksempel under fase 4, ikke en egen fase
  - Fase 5 (visjon): uavhengig sikkerhetstest, oppdatert ROS og gjennomgang med sikkerhet og internrevisjonen
- Data om Navs brukere (innbyggere og saksdata) er aldri tillatt i Fleet
- Ytre datoer vi kjenner: statsråden vil fremme KI-loven for Stortinget våren 2027, og de første reglene for høyrisiko-KI i EU gjelder fra 2. desember 2027. https://www.regjeringen.no/no/aktuelt/id3169693/
- Overgang: «Hva kan disse byggeklossene gjøre mulig i fase 4? La oss se på ett eksempel: migrering av eldre systemer.»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Eksempel i fase 4: migrering av eldre systemer</h1>
<p class="subtitle !opacity-100">Ingen team gjør dette i dag <span class="chip amber align-middle ml-2">eksempel</span></p>

::default::
<div class="my-auto grid grid-cols-5 gap-4 text-center">
  <div class="feature-card grid grid-rows-[2rem_2.5rem_auto] place-items-center gap-2 !px-2 !text-center">
    <span class="i-carbon-document-view text-2xl text-blue-700" aria-hidden="true"></span>
    <h3 class="!m-0 !text-base">Lesende MCP-server</h3>
    <span class="chip amber">eksempel</span>
  </div>
  <div class="feature-card grid grid-rows-[2rem_2.5rem_auto] place-items-center gap-2 !px-2 !text-center">
    <span class="i-carbon-notebook text-2xl text-blue-700" aria-hidden="true"></span>
    <h3 class="!m-0 !text-base">Skills</h3>
    <span class="chip amber">eksempel</span>
  </div>
  <div class="feature-card grid grid-rows-[2rem_2.5rem_auto] place-items-center gap-2 !px-2 !text-center">
    <img class="size-8" src="/icons/fleet/nav-fleet.svg?v=8" alt="" />
    <h3 class="!m-0 !text-base">fleet-runtime</h3>
    <span class="chip slate">visjon</span>
  </div>
  <div class="feature-card grid grid-rows-[2rem_2.5rem_auto] place-items-center gap-2 !px-2 !text-center">
    <span class="i-carbon-compare text-2xl text-blue-700" aria-hidden="true"></span>
    <h3 class="!m-0 !text-base">Dolly-test</h3>
    <span class="chip amber">eksempel</span>
  </div>
  <div class="feature-card grid grid-rows-[2rem_2.5rem_auto] place-items-center gap-2 !px-2 !text-center">
    <span class="i-carbon-direction-straight text-2xl text-blue-700" aria-hidden="true"></span>
    <h3 class="!m-0 !text-base">Stabil gatewayrute</h3>
    <span class="chip amber">eksempel</span>
  </div>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Dette er et eksempel under fase 4, ikke en egen fase. Ingen team gjør dette i dag
- Poenget er å vise hva de samme byggeklossene kan brukes til når team skal flytte av eldre systemer:
  1) Lesende MCP-server (eksempel) eksponerer kode, skjema, batchjobber og kontrakter fra det eldre systemet, uten data
  2) Migreringsoppskrifter som Skills (eksempel) sikrer at agentene alltid bruker nyeste godkjente oppskrift
  3) fleet-runtime (visjon, ikke bygget) kan kjøre masse-migrering på tvers av repoer i sandkasse og opprette én PR per app. Teamet godkjenner hver PR, og nødbryter eller tilbaketrekking stopper batchen
  4) Likhetstest med Dolly (eksempel) tester gammel mot ny løsning med syntetiske testdata
  5) Stabil rute i fleet-gateway (eksempel) lar konsumentene beholde samme adresse mens baksiden byttes ut steg for steg
- Viktig grense: ingen brukerdata i Fleet. Selve datamigreringen av saksdata skjer utenfor Fleet
- Overgang: «Det er fortsatt ting vi må avklare underveis.»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Seks spørsmål vi må avklare underveis</h1>
<p class="subtitle">Ingen av dem stopper fase 1 og 2</p>

::default::
<div class="card-row">
  <div class="feature-card">
    <h3>Identitet</h3>
    <p>Nais STS, Entra Agent ID eller begge?</p>
  </div>
  <div class="feature-card green">
    <h3>Datagrense</h3>
    <p>ROS dekker ansattdata og interne data. Data om Navs brukere er aldri tillatt i Fleet. Hvordan håndhever vi grensen i praksis?</p>
  </div>
  <div class="feature-card amber">
    <h3>KI-loven</h3>
    <p>Blir noen av agentene høyrisiko? Vi har ikke vurdert det.</p>
  </div>
</div>
<div class="card-row">
  <div class="feature-card purple">
    <h3>Drift</h3>
    <p>Hvem tar oppgradering, hendelser og kapasitet når vi eier hele clusteret?</p>
  </div>
  <div class="feature-card green">
    <h3>Modeller</h3>
    <p>Dekker GCP-avtalen modellene vi trenger?</p>
  </div>
  <div class="feature-card">
    <h3>Leverandørbinding</h3>
    <p>Blir vi bundet til én leverandør, eller holder MCP og egen modell det åpent?</p>
  </div>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
Overgang: «La oss oppsummere, og se hva dere kan gjøre på mandag.»

- Identitet: målbildet er ikke bestemt. Vi har sendt spørsmål til Nais om Nais STS. Det er det største hullet
- Datagrense: ROS dekker ansattdata og interne data. Data om Navs brukere (innbyggere og saksdata) er aldri tillatt i Fleet. Vi må avklare hvordan grensen håndheves teknisk og i oppfølgingen av teamene
- KI-loven: vi har ikke vurdert om noen intern Nav-agent blir høyrisiko etter KI-forordningen. Det må en jurist vurdere
- Drift: vi eier hele clusteret for fleet-runtime. Det må planlegges før kjøretiden går i drift
- Modeller: dekker GCP-avtalen modellene vi trenger i Vertex AI? Det er et åpent spørsmål
- Leverandørbinding: åpne standarder og «ta med egen modell» gjør det billigere å bytte (vår vurdering)
- Lisensspørsmålet er avklart: agenter uten person bak bruker ikke Copilot-lisens. Eierskapet er også avklart: team copilot eier plattformen, og teamene eier sine agenter og verktøy

Hva vi ber om, hvis noen spør:
- Innspill til styringsmodellen og ansvarsdelingen
- Navngitte folk fra Nais, sikkerhet og en jurist til å se på identitet, datagrense og KI-forordningen
- Team med interne verktøy som vil prøve ut /fleet i lukket pilot
-->

---
layout: default
---

::header::
<h1 class="text-4xl font-black">Felles byggeklosser, trygge agenter</h1>
<p class="tagline mt-2">Teamene eier agentene. Fleet gjør det trygt å sette dem i produksjon.</p>

::default::
<h2 class="text-2xl font-bold text-center mt-14 mb-6">Gjør dette på mandag</h2>
<div class="three">
  <div class="feature-card">
    <h3>1. Registrer en MCP-server</h3>
    <p>Gå til <code>/fleet</code> (lukket pilot i prod, med Nav-innlogging) og registrer teamets første server.</p>
  </div>
  <div class="feature-card green">
    <h3>2. Start med bare lesing</h3>
    <p>Begynn med verktøy som bare leser åpne eller interne data, eller syntetiske testdata.</p>
  </div>
  <div class="feature-card blue">
    <h3>3. Spør oss på Slack</h3>
    <p>Ta kontakt i <code>#ki-produktutvikling-diskusjon</code> hvis dere vil prøve ut eller lurer på noe.</p>
  </div>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Avslutningen i én setning: teamene eier agentene, og Fleet gjør det trygt å sette dem i produksjon
- Gjør dette på mandag:
  1) Registrer en MCP-server i /fleet (lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice))
  2) Start med verktøy som bare leser åpne eller interne data, eller syntetiske testdata
  3) Spør i #ki-produktutvikling-diskusjon hvis dere vil prøve ut eller trenger hjelp
- Figuren: de samme pilene som på forsiden, i formasjon på felles kurs
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Teamene tar med egen modell</h1>
<p class="subtitle">Plattformen koster infrastruktur og drift. Ingen felles modellpott <span class="chip slate align-middle ml-2">Vedlegg</span> <span class="chip green align-middle ml-1">Besluttet</span></p>

::default::
<div class="card-row">
  <div class="feature-card">
    <h3>Egen modell</h3>
    <p>Hvert team har egen modelltilgang, avtale og faktura. Først Vertex AI i teamets eget GCP-prosjekt.</p>
  </div>
  <div class="feature-card green">
    <h3>Copilots regler</h3>
    <p>Én liste over godkjente modeller og leverandører. Copilot brukes bare på vegne av en bruker med lisens.</p>
  </div>
  <div class="feature-card amber">
    <h3>Ingen brukerdata</h3>
    <p>Åpne og interne data og syntetiske testdata. Data om Navs brukere er aldri tillatt i Fleet.</p>
  </div>
</div>
<p class="footnote">Bruk og kostnad måles per team og agent, med budsjett, varsler og stopp <span class="chip amber ml-1">neste</span>. Nøklene legges på utenfor sandkassen.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning · ikke låst</span>

<!--
- Vedlegg: modelltilgang og kostnadsmodell (besluttet retning)
- Copilot-lisensen er personlig. En agent uten en person bak bruker ikke Copilot-lisens, men Vertex AI i teamets prosjekt eller en annen kobling teamet tar med selv
- Vertex AI først: ingen statisk nøkkel, faktura til teamets prosjekt, og den brukes allerede av apper i Nav
- Modellreglene er de samme som for Copilot. Vi lager ikke en egen liste for agenter
- Data om Navs brukere (innbyggere og saksdata) er aldri tillatt i Fleet. Gatewayen skal avvise kall som bryter datakategorien
- Måling skjer i Fleet, ikke hos agenten, så agenten kan ikke underrapportere. Budsjett, varsler og stopp er neste steg
- Åpent spørsmål: dekker GCP-avtalen modellene vi trenger?
-->
