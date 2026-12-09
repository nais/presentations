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
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
Overgang: «La oss se på fire agenter.»

- Dette er en plan med gjeldende retning. Den er ikke låst, og eieren har sagt at ingenting er hugget i stein
- Statusordene vi bruker: «finnes» og «kjører» er i drift, «under arbeid» bygges nå, «neste» er planlagt steg, «eksempel» viser en tenkt bruk, og «visjon» er retningen uten ferdig løsning
- Rekkefølgen i fem deler: 1) Eksempel: fire agenter, isfjellet og ett spørsmål gjennom Fleet. 2) Hvorfor og hvordan: felles behov, formål og grenser, samspillet med Nais og Nada, fire moduler, fleet-runtime og flyten fra app til MCP-servere, med notater om registrering og første kall. 3) Tillit og praksis: revisjon, Aksel Studio før og etter Fleet, ansvar, selvbetjening i /fleet, identiteter i et verktøykall, agentprofilen og menneskelige beslutninger. 4) Fra utviklerens stol i Aksel Studio: oppsett i Git, start av en agentøkt, strømmen og godkjenning i appen. 5) Veien videre: status og veikart, seks spørsmål og avslutning.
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
    <span :class="{ on: $clicks === 1 }">Dolly</span>
    <span :class="{ on: $clicks === 2 }">Nais Console</span>
    <span :class="{ on: $clicks === 3 }">Støtte til etterlevelse</span>
  </div>
  <div class="five-frame">
    <div class="app ax" :class="{ on: $clicks === 0 }">
      <BrowserWindow url="aksel-studio" class="aw">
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
      <BrowserWindow url="dolly" class="aw">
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
      <BrowserWindow url="nais console" class="aw">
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
      <BrowserWindow url="støtte til etterlevelse" class="aw">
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
      <h3>Aksel Studio</h3>
      <p>Designeren beskriver hva hun vil ha.</p>
      <p>Agenten foreslår en prototype med Aksel-komponenter.</p>
      <p>Ingenting endres før designeren trykker Godta.</p>
    </div>
    <div class="uc" :class="{ on: $clicks === 1 }">
      <h3>Dolly</h3>
      <p>Testeren ber om testpersoner med vanlige ord.</p>
      <p>Agenten fyller ut bestillingen med syntetiske data.</p>
      <p>Ingenting bestilles før testeren trykker Opprett personer.</p>
    </div>
    <div class="uc" :class="{ on: $clicks === 2 }">
      <h3>Nais Console</h3>
      <p>Utvikleren lurer på hvorfor appen feiler.</p>
      <p>Agenten leser hendelsene og forklarer årsaken.</p>
      <p>Utvikleren bestemmer om rettelsen skal bli en PR.</p>
    </div>
    <div class="uc" :class="{ on: $clicks === 3 }">
      <h3>Støtte til etterlevelse</h3>
      <p>Verktøyet eksponerer data som en MCP-server i Fleet, uten eget KI-prosjekt.</p>
      <p>Agenten leser kode, Nais-oppsett og Behandlingskatalogen og skriver utkast per krav med kilder.</p>
      <p>Teamet kontrollerer og godkjenner svaret.</p>
    </div>
  </div>
  <p class="uc-common">Alle fire trenger det samme under: identitet, regler for verktøy, isolert kjøring, godkjenning og sporing.</p>
</div>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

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
<p class="subtitle">Designagenten i Aksel Studio. Fleet tar seg av det som ligger under vannlinjen</p>

::default::
<div class="tip">
  <BrowserWindow url="aksel-studio" class="tip-win" role="img" aria-label="Aksel Studio med en KI-assistent i et sidepanel. Fem nummererte punkter i chatten svarer til fem byggeklosser: fleet-gateway handler på vegne av designeren, fleet-control slipper bare til verktøy agenten har lov til, fleet-runtime bygger isolert uten nøkler i sandkassen, appen ber designeren si ja før en bestilling, og fleet-radar viser revisjon og kostnad for hvert steg.">
    <div class="km-top">
      <strong>Aksel Studio</strong>
      <span class="on">Søknadsskjema</span>
      <span>Konsepter</span>
      <span class="km-login">Designer <b class="pin a-fade" style="--d: 0.9s">1</b></span>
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
        <li class="a-rise" style="--d: 0.9s"><b class="pin">1</b><span>Handler på vegne av designeren</span><code>fleet-gateway</code></li>
        <li class="a-rise" style="--d: 1.2s"><b class="pin">2</b><span>Bare verktøy agenten har lov til</span><code>fleet-control</code></li>
        <li class="a-rise" style="--d: 1.5s"><b class="pin">3</b><span>Bygger isolert, uten nøkler</span><code>fleet-runtime</code></li>
        <li class="a-rise" style="--d: 1.8s"><b class="pin">4</b><span>Ingen bestilling uten ja fra designeren</span><code>appen</code></li>
        <li class="a-rise" style="--d: 2.1s"><b class="pin">5</b><span>Revisjon og kostnad per steg</span><code>fleet-radar</code></li>
      </ol>
    </div>
    <div class="tip-base a-fade" style="--d: 2.4s">Teamets egen modell · MCP-servere fra teamene · Nais</div>
  </div>
</div>
<p class="footnote tight a-fade" style="--d: 2.6s">Teamet eier appen, agenten og det agenten gjør. Fleet leverer byggeklossene under vannlinjen og håndhever reglene.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Svar på spørsmålet «er ikke dette bare en chat på en side?». Chatvinduet er enkelt. Det som gjør det trygt å sette i produksjon, ligger under vannlinjen
- Eksemplet er Aksel Studio, der designere lager prototyper med KI. Konseptet er oppdiktet. Flyttingen til Fleet er et forslag
- Gå gjennom punktene i rekkefølge. Hvert nummer i chatten svarer til en byggekloss
- Punkt 1: fleet-gateway vet hvem brukeren er og hvilken agent som spør, og bytter til et token per verktøy
- Punkt 2: fleet-control har agentprofilen. Den sier hvilke verktøy agenten får bruke. Rettighetene er snittet av det brukeren, MCP-serveren og agenten har lov til
- Punkt 3: bygget kjører i fleet-runtime. Sandkassen er stengt for trafikk ut, og modellnøkler legges på utenfor sandkassen
- Punkt 4: å bestille i Dolly er skriving. Appen spør brukeren, og økten venter på svaret. At økten kan pause og spørre, kommer etter fase 1
- Ja/Nei i chatten bekrefter bare ett enkelt verktøykall. Viktigere godkjenninger, som et etterlevelsesvar eller en PR, tas i løsningen med brukerens egen innlogging (se «Agenten foreslår, mennesket bestemmer»)
- Punkt 5: fleet-radar viser revisjonen av hvert kall med bruker og agent, og bruken per team og agent
- Data: bare åpne og interne data og syntetiske testdata. Data om Navs brukere er aldri tillatt i Fleet
- Overgang: «Hva skjer egentlig under vannlinjen når designeren trykker enter?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Fleet passer på hvert steg</h1>
<p class="subtitle">Ett spørsmål, fem steg under vannlinjen</p>

::default::
<svg class="dg seq" viewBox="0 0 880 340" role="img" aria-label="Sekvensdiagram i fem steg. 1: Designeren spør i Aksel Studio, og appen starter en økt i fleet-runtime. 2: Agenten spør teamets egen modell, og nøkkelen legges på utenfor sandkassen. 3: Agenten søker etter testpersoner i Dolly gjennom fleet-gateway, og fleet-control sjekker at agenten har lov. 4: Agenten foreslår å bestille en testperson, og designeren sier ja i appen. 5: Agenten bestiller gjennom fleet-gateway, som sjekker godkjenningen, og økten avsluttes med et artefakt. Nederst viser fleet-radar én revisjonslinje per steg.">
  <defs><marker id="ar9" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
  <rect x="15.0" y="0" width="110" height="44" rx="8" class="b"/><text x="70" y="19" class="t" text-anchor="middle">Designer</text><text x="70" y="36" class="s" text-anchor="middle">Aksel Studio</text><line x1="70" y1="44" x2="70" y2="284" class="life"/><rect x="215.0" y="0" width="150" height="44" rx="8" class="p"/><text x="290" y="19" class="t" text-anchor="middle">Agent</text><text x="290" y="36" class="s" text-anchor="middle">fleet-runtime</text><line x1="290" y1="44" x2="290" y2="284" class="life"/><rect x="425.0" y="0" width="150" height="44" rx="8" class="p"/><text x="500" y="19" class="t" text-anchor="middle">fleet-gateway</text><text x="500" y="36" class="s" text-anchor="middle">sjekker verktøykall</text><line x1="500" y1="44" x2="500" y2="284" class="life"/><rect x="635.0" y="0" width="110" height="44" rx="8" class="b"/><text x="690" y="19" class="t" text-anchor="middle">Modell</text><text x="690" y="36" class="s" text-anchor="middle">teamets egen</text><line x1="690" y1="44" x2="690" y2="284" class="life"/><rect x="760.0" y="0" width="110" height="44" rx="8" class="b"/><text x="815" y="19" class="t" text-anchor="middle">Verktøy</text><text x="815" y="36" class="s" text-anchor="middle">Dolly</text><line x1="815" y1="44" x2="815" y2="284" class="life"/>
  <rect x="0" y="292" width="880" height="46" rx="8" class="n"/><text x="10" y="302" class="s rad">revisjon i fleet-radar</text>
  <g v-click><line x1="70" y1="74" x2="282" y2="74" class="a" marker-end="url(#ar9)"/><text x="190" y="68" class="s" text-anchor="middle">Start økt (økt-API)</text><rect x="47" y="59" width="18" height="18" rx="4" class="pn"/><text x="56" y="71.5" class="pnt" text-anchor="middle">1</text><rect x="282" y="64" width="16" height="200" rx="3" class="sbx"/><text x="276" y="100" class="s sbt" text-anchor="end">sandkasse for økten</text><g><g class="lg"><rect x="18" y="306" width="132" height="24" rx="5"/><text x="84" y="322" text-anchor="middle">1 · start</text></g></g></g>
  <g v-click><line x1="298" y1="112" x2="690" y2="112" class="a" marker-end="url(#ar9)"/><text x="400" y="106" class="s" text-anchor="middle">Lag skjemaet</text><rect x="307" y="87" width="18" height="18" rx="4" class="pn"/><text x="316" y="99.5" class="pnt" text-anchor="middle">2</text><text x="560" y="126" class="s gwt" text-anchor="middle">nøkkelen legges på utenfor sandkassen</text><line x1="690" y1="140" x2="300" y2="140" class="a ret" marker-end="url(#ar9)"/><g class="lg"><rect x="162" y="306" width="132" height="24" rx="5"/><text x="228" y="322" text-anchor="middle">2 · modell · ok</text></g></g>
  <g v-click><line x1="298" y1="168" x2="815" y2="168" class="a" marker-end="url(#ar9)"/><circle cx="500" cy="168" r="4.5" class="gwd"/><text x="400" y="162" class="s" text-anchor="middle">Finn testpersoner</text><rect x="307" y="143" width="18" height="18" rx="4" class="pn"/><text x="316" y="155.5" class="pnt" text-anchor="middle">3</text><g class="chk"><rect x="410" y="174" width="180" height="20" rx="10"/><text x="500" y="188" text-anchor="middle">fleet-control: agenten har lov ✓</text></g><line x1="815" y1="206" x2="300" y2="206" class="a ret" marker-end="url(#ar9)"/><text x="720" y="200" class="s" text-anchor="middle">ingen passer</text><g class="lg"><rect x="306" y="306" width="132" height="24" rx="5"/><text x="372" y="322" text-anchor="middle">3 · lesing · ok</text></g></g>
  <g v-click><line x1="282" y1="232" x2="70" y2="232" class="a ret" marker-end="url(#ar9)"/><text x="180" y="226" class="s" text-anchor="middle">Bestille testperson?</text><rect x="77" y="207" width="18" height="18" rx="4" class="pn"/><text x="86" y="219.5" class="pnt" text-anchor="middle">4</text><g class="chk"><rect x="20" y="240" width="200" height="20" rx="10"/><text x="120" y="254" text-anchor="middle">designeren sier ja i appen ✓</text></g><g class="lg"><rect x="450" y="306" width="132" height="24" rx="5"/><text x="516" y="322" text-anchor="middle">4 · godkjent</text></g></g>
  <g v-click><line x1="298" y1="258" x2="815" y2="258" class="a" marker-end="url(#ar9)"/><circle cx="500" cy="258" r="4.5" class="gwd"/><text x="580" y="252" class="s" text-anchor="middle">Bestill testperson</text><rect x="307" y="233" width="18" height="18" rx="4" class="pn"/><text x="316" y="245.5" class="pnt" text-anchor="middle">5</text><text x="290" y="280" class="s" text-anchor="middle">økten avsluttes, resultat som artefakt</text><g class="chk"><rect x="420" y="264" width="160" height="20" rx="10"/><text x="500" y="278" text-anchor="middle">fleet-gateway: godkjent ✓</text></g><g class="lg"><rect x="594" y="306" width="132" height="24" rx="5"/><text x="660" y="322" text-anchor="middle">5 · skriving · ok</text></g></g>
</svg>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Samme eksempel som forrige lysbilde. Klikk gjennom stegene
- 1: Aksel Studio starter en agentøkt gjennom økt-API-et i fleet-control og får en økt-ID. Økten kjører i en egen sandkasse i fleet-runtime
- 2: Agenten spør teamets egen modell. Forslaget er å starte med Vertex AI i teamets eget GCP-prosjekt. Modelltilgangen legges på utenfor sandkassen, så agenten ser aldri nøkkelen hvis modellen krever en
- 3: Agenten søker i Dolly gjennom fleet-gateway. fleet-control sier hva agentprofilen har lov til. Dolly lager bare syntetiske testpersoner
- 4: Å bestille er skriving. Appen spør designeren, og økten venter. At økten kan pause og spørre via appen, er utenfor fase 1
- Ja/Nei i appen bekrefter bare ett enkelt verktøykall. Viktigere godkjenninger, som et etterlevelsesvar eller en PR, tas i løsningen med brukerens egen innlogging (se «Agenten foreslår, mennesket bestemmer»)
- 5: Bestillingen går gjennom fleet-gateway, som sjekker godkjenningen. Økten avsluttes, og resultatet kommer som et artefakt
- Nederst: fleet-radar viser én revisjonslinje per steg, med bruker, agent, verktøy, utfall og trace-ID
- Teamet har skrevet appen, chatten og agenten. Resten er Fleet
- Overgang: «Hvorfor skal ikke hvert team bygge alt dette selv?»
-->

---

::header::
<h1 class="text-3xl font-bold">Mange team trenger det samme, men bygger det hver for seg</h1>
<p class="subtitle">Det gir dobbeltarbeid når KI skal fra forsøk til produksjon</p>

::default::
<div class="shift">
  <div></div>
  <div class="shift-h">Forsøk</div>
  <div class="shift-h now">Produksjon med Fleet</div>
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
  <div class="now">Synlig per team og agent, med budsjett og stopp</div>
</div>
<p class="footnote">Alle trenger det samme: tilgang på vegne av brukeren, trygge verktøy og modeller, og sporing av hva agenten gjorde.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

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
<p class="subtitle">Fyller laget mellom appene og modellene. Erstatter verken Nais eller Nada</p>

::default::
<div class="goals">
  <div>
    <h3>Formål og plassering</h3>
    <p class="goal-big">Felles byggeklosser for alt agentarbeid som leser og skriver gjennom MCP, på vegne av en person eller et team. Agentøkter kan vare lenge. En PR er én type resultat.</p>
    <h3>Visjon: fire egenskaper</h3>
    <div class="goal-chips"><span>Selvbetjent</span><span>Automatiske rekkverk</span><span>Egen modelltilgang</span><span>Fullt innsyn</span></div>
  </div>
  <div>
    <h3>Grenser (ikke-mål)</h3>
    <div class="nogo"><span class="i-carbon-close-outline" /><strong>Data om Navs brukere</strong></div>
    <div class="nogo"><span class="i-carbon-close-outline" /><strong>Drifte språkmodeller</strong></div>
    <div class="nogo"><span class="i-carbon-close-outline" /><strong>Tjenester for innbyggere</strong></div>
    <div class="nogo"><span class="i-carbon-close-outline" /><strong>Eget agentisk rammeverk</strong></div>
  </div>
</div>
<p class="footnote tight">Teamet tar med egen modell og eier agenten. Fleet leverer gateway, kontroll, kjøretid og innsyn.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Formål, suksessmål og ikke-mål er eierens retning. Den er ikke låst
- Besluttet: Fleet kjører alle typer agentarbeid som leser og skriver gjennom MCP. En agentøkt kan leve lenge, med strømming og samspill underveis, og består av én eller flere kjøringer. Resultatet er JSON, filer og MCP-kall; en PR er én type. Første pilotteam er Aksel Studio
- To profiltyper: «På vegne av person» bruker personens tilgang snittet med profilen (OBO). «På vegne av team» bruker apptoken uten person, foreløpig bare lesing og ingen MCP
- Fleet bruker Nais der det passer og henter kontekst fra Nada
- Målgruppen er team som vil sette en KI-agent i produksjon i interne Nais-apper og utviklerverktøy (VS Code, Copilot CLI, OpenCode, senere fleet-runtime)
- Laget mellom apper og modeller: tre plattformer som jobber sammen. Nais kjører apper, identitet og nettverk. Nada har data og domenekunnskap. nav-fleet fyller laget imellom. Rollene er vår beskrivelse og ikke avklart med Nais eller Nada
- Visjonen i fire egenskaper: selvbetjent (teamet endrer selv, alt logges), automatiske rekkverk (kvote, Pause og revisjon), egen modelltilgang (teamet tar med egen modell, med Vertex AI som forslag til første modelltilgang) og fullt innsyn (for teamet, eierne og revisorene)
- Data om Navs brukere (innbyggere og saksdata) er aldri tillatt i Fleet. Bare åpne og interne data og syntetiske testdata
- Vi drifter ikke språkmodeller, lager ikke tjenester for innbyggere og bygger ikke et eget agentisk rammeverk. Teamene bruker standard MCP-SDK og får veiledning og maler
- Suksessmål: antall team som tilbyr MCP-servere, antall agenter i produksjon, ingen alvorlige hendelser, og tiden fra idé til kjørende agent
- Selvbetjeningen ligger under /fleet på ki-utvikling.nav.no (lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice))
- Overgang: «Hvor passer Fleet inn mellom appene og modellene, og hvordan spiller det sammen med Nais og Nada?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Fleet fyller laget mellom appene og modellene</h1>
<p class="subtitle">Fleet bygger på det vi har. Rollefordelingen er ikke avklart med Nais eller Nada</p>

::default::
<svg class="dg" viewBox="0 0 880 330" role="img" aria-label="samspillet mellom Nais, nav-fleet og Nada. Fleet bruker Nais der det passer og kan hente data og kontekst fra Nada med tilgangsstyring. Nais og Nada kan også bruke Fleet. Over står Nais-apper og utviklerverktøy som bygger på Fleet. Under står teamets egen modelltilgang, med Vertex AI i teamets eget GCP-prosjekt som forslag, og fleet-runtime på eget GKE-cluster utenfor Nais. Selvbetjeningen og MCP-katalogen ligger på ki-utvikling.nav.no.">
  <defs><marker id="ar1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
  <rect x="200" y="2" width="480" height="40" rx="8" class="b"/>
  <text x="440" y="27" text-anchor="middle" class="t">Nais-apper og utviklerverktøy</text>
  <line x1="440" y1="42" x2="440" y2="72" class="a" marker-end="url(#ar1)"/>
  <text x="452" y="61" class="s">bygger på Fleet</text>
  <rect x="0" y="74" width="190" height="124" rx="10" class="n"/>
  <text x="95" y="116" text-anchor="middle" class="h">Nais</text>
  <text x="95" y="144" text-anchor="middle" class="s">kjører apper</text>
  <text x="95" y="162" text-anchor="middle" class="s">og infrastruktur</text>
  <rect x="345" y="74" width="190" height="124" rx="10" class="p"/>
  <text x="440" y="116" text-anchor="middle" class="h">nav-fleet</text>
  <text x="440" y="144" text-anchor="middle" class="s">gateway, control,</text>
  <text x="440" y="162" text-anchor="middle" class="s">runtime og radar</text>
  <rect x="690" y="74" width="190" height="124" rx="10" class="n"/>
  <text x="785" y="116" text-anchor="middle" class="h">Nada</text>
  <text x="785" y="144" text-anchor="middle" class="s">data og domenekunnskap:</text>
  <text x="785" y="162" text-anchor="middle" class="s">konteksten agentene trenger</text>
  <text x="267" y="104" text-anchor="middle" class="s">bruker Nais</text>
  <line x1="343" y1="112" x2="194" y2="112" class="a" marker-end="url(#ar1)"/>
  <text x="267" y="130" text-anchor="middle" class="s">der det passer</text>
  <line x1="192" y1="160" x2="341" y2="160" class="a" marker-end="url(#ar1)"/>
  <text x="267" y="178" text-anchor="middle" class="s">kan bruke Fleet</text>
  <text x="612" y="104" text-anchor="middle" class="s">henter data og kontekst</text>
  <line x1="537" y1="112" x2="686" y2="112" class="a" marker-end="url(#ar1)"/>
  <text x="612" y="130" text-anchor="middle" class="s">med tilgangsstyring</text>
  <line x1="688" y1="160" x2="539" y2="160" class="a" marker-end="url(#ar1)"/>
  <text x="612" y="178" text-anchor="middle" class="s">kan bruke Fleet</text>
  <line x1="440" y1="198" x2="440" y2="228" class="a" marker-end="url(#ar1)"/>
  <text x="452" y="217" class="s">bruker modellene og kjører sandkassene</text>
  <rect x="0" y="230" width="880" height="64" rx="8" class="b"/>
  <text x="20" y="255" class="t">Modeller</text>
  <text x="200" y="255" class="s">teamets egen modelltilgang. Forslag: Vertex AI i teamets eget GCP-prosjekt</text>
  <text x="20" y="281" class="t">fleet-runtime</text>
  <text x="200" y="281" class="s">på eget GKE-cluster, utenfor Nais-clusterne</text>
  <text x="0" y="322" class="t">ki-utvikling.nav.no</text>
  <text x="170" y="322" class="s">selvbetjening under /fleet og katalog over MCP-servere (besluttet)</text>
</svg>
<p class="footnote tight">Bygget på samme premiss og integrasjoner som plattformen og verktøyene teamene allerede kjenner.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
Overgang: «Hvordan fordeler de fire Fleet-modulene oppgavene, og hva leverer teamene selv gjennom MCP-serverne?»

- Tre plattformer med hver sin oppgave. Fleet erstatter ingen av dem
- Dette er vår beskrivelse av rollene. Vi har ikke avklart dem med Nais eller Nada
- Fleet bruker Nais til apper, nettverk og innlogging gjennom Texas. Planen er å kjøre agentsandkassene i et eget GKE-cluster som team copilot drifter
- Hvert team tar med sin egen modelltilgang. Vi foreslår å starte med Vertex AI i teamets eget GCP-prosjekt. Vi drifter ikke språkmodeller
- Vi ser for oss at Fleet kan hente data og kontekst fra Nada med tilgangsstyring
- Fleet er vårt forslag til deler av kjøreplanet for agenter som kjører som tjenester. Modellgatewayen ligger utenfor Fleet. Teamet tar med egen modelltilgang, og nøklene legges på i fleet-runtime. Appen eier oppdrag og arbeidsflyter og starter økter gjennom fleet-control. Ressurseieren avgjør tilgangen
- Saksbehandling og innbyggerdialog er utenfor piloten. Selvbetjeningen har vært i lukket pilot i prod siden 25. november
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Fire moduler og MCP-servere fra teamene</h1>
<p class="subtitle">Appene kjører på Nais. Agentene kjører i fleet-runtime. Registeret viser hva som finnes</p>

::default::
<svg class="dg mod" viewBox="0 0 880 380" role="img" aria-label="Øverst tre innganger: Nais-apper som starter agentøkter, med et foreslått utviklersett; teamets oppsett med selvbetjening i /fleet og Git-deploy; og utviklerverktøy som kaller verktøy. I midten nav-fleet med fleet-control, fleet-runtime og fleet-gateway, fleet-radar for innsyn og et bånd for identitet. Nederst registeret, teamets egen modell og teamenes MCP-servere.">
  <defs><marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
  <g class="a-rise" style="--d: 0.1s; --dy: -12px">
    <rect x="0" y="2" width="270" height="66" rx="8" class="b"/>
    <text x="135" y="22" class="t" text-anchor="middle">Nais-apper</text>
    <text x="135" y="39" class="s" text-anchor="middle">starter agentøkter, f.eks. Aksel Studio</text>
    <text x="135" y="58" class="s x" text-anchor="middle">utviklersett: tynn klient, Next.js-mal, Aksel</text>
  </g>
  <g class="a-rise" style="--d: 0.15s; --dy: -12px">
    <rect x="300" y="2" width="280" height="66" rx="8" class="b"/>
    <text x="440" y="22" class="t" text-anchor="middle">Teamets oppsett</text>
    <text x="440" y="39" class="s" text-anchor="middle">selvbetjening i /fleet</text>
    <text x="440" y="56" class="s" text-anchor="middle">Git-deploy (.nais/fleet)</text>
  </g>
  <g class="a-rise" style="--d: 0.2s; --dy: -12px">
    <rect x="610" y="2" width="270" height="66" rx="8" class="b"/>
    <text x="745" y="22" class="t" text-anchor="middle">Utviklerverktøy</text>
    <text x="745" y="39" class="s" text-anchor="middle">VS Code, Copilot CLI, OpenCode</text>
  </g>
  <g class="a-fade" style="--d: 0.4s"><line x1="135" y1="68" x2="135" y2="123" class="a" marker-end="url(#ar2)"/><text x="145" y="98" class="s">økt-API</text></g>
  <g class="a-fade" style="--d: 0.7s"><line x1="745" y1="68" x2="745" y2="123" class="a" marker-end="url(#ar2)"/><text x="755" y="98" class="s">verktøykall</text></g>
  <rect x="0" y="80" width="880" height="232" rx="10" class="p" style="fill-opacity: .55"/>
  <text x="440" y="102" class="h" text-anchor="middle">nav-fleet</text>
  <g class="a-rise" style="--d: 0.4s">
    <rect x="16" y="128" width="262" height="96" rx="8" class="b"/>
    <text x="147" y="152" class="t" text-anchor="middle">fleet-control</text>
    <text x="147" y="174" class="s" text-anchor="middle">MCP-servere, agentprofiler, økter</text>
    <text x="147" y="194" class="s" text-anchor="middle">godkjenning og budsjett</text>
  </g>
  <g class="a-rise" style="--d: 0.55s">
    <rect x="309" y="128" width="262" height="96" rx="8" class="b"/>
    <text x="440" y="152" class="t" text-anchor="middle">fleet-runtime</text>
    <text x="440" y="174" class="s" text-anchor="middle">sandkasse per kjøring, eget cluster</text>
    <text x="440" y="194" class="s" text-anchor="middle">ingen trafikk ut, ingen nøkler</text>
  </g>
  <g class="a-rise" style="--d: 0.7s">
    <rect x="602" y="128" width="262" height="96" rx="8" class="b"/>
    <text x="733" y="152" class="t" text-anchor="middle">fleet-gateway</text>
    <text x="733" y="174" class="s" text-anchor="middle">inngangen for alle verktøykall</text>
    <text x="733" y="194" class="s" text-anchor="middle">verktøyliste, kvote og Pause</text>
  </g>
  <g class="a-fade" style="--d: 0.55s"><line x1="278" y1="176" x2="304" y2="176" class="a" marker-end="url(#ar2)"/></g>
  <g class="a-fade" style="--d: 0.7s"><line x1="571" y1="176" x2="597" y2="176" class="a" marker-end="url(#ar2)"/></g>
  <g class="a-rise" style="--d: 0.85s">
    <rect x="16" y="234" width="848" height="28" rx="8" class="b"/>
    <text x="32" y="253" class="t" style="font-size: 13.5px">fleet-radar</text>
    <text x="126" y="253" class="s">innsyn og revisjon: hver økt, hvert kall og hver endring</text>
  </g>
  <g class="a-rise" style="--d: 0.95s">
    <rect x="16" y="270" width="848" height="30" rx="8" class="idband"/>
    <text x="32" y="290" class="t" style="font-size: 13.5px">Identitet</text>
    <text x="110" y="290" class="s">personens token (OBO) · App-tilgang · agentens signerte header fra fleet-gateway</text>
  </g>
  <g class="a-fade" style="--d: 0.4s"><line x1="147" y1="312" x2="147" y2="323" class="a" marker-end="url(#ar2)"/></g>
  <g class="a-fade" style="--d: 0.55s"><line x1="440" y1="312" x2="440" y2="323" class="a" marker-end="url(#ar2)"/></g>
  <g class="a-fade" style="--d: 0.7s"><line x1="733" y1="312" x2="733" y2="323" class="a" marker-end="url(#ar2)"/></g>
  <rect x="0" y="328" width="290" height="50" rx="8" class="n"/>
  <text x="145" y="349" class="t" text-anchor="middle">Registeret</text>
  <text x="145" y="367" class="s" text-anchor="middle">offentlig lesekopi av fleet-control</text>
  <rect x="300" y="328" width="280" height="50" rx="8" class="q"/>
  <text x="440" y="349" class="t" text-anchor="middle">Teamets egen modell</text>
  <text x="440" y="367" class="s" text-anchor="middle">Forslag: Vertex AI</text>
  <rect x="590" y="328" width="290" height="50" rx="8" class="n"/>
  <text x="735" y="349" class="t" text-anchor="middle">MCP-servere</text>
  <text x="735" y="367" class="s" text-anchor="middle">teamene eier verktøy, data og risiko</text>
</svg>
<style>
.mod .idband { fill: #fff; stroke: #2563eb; stroke-dasharray: 5 4; }
</style>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Øverst er inngangene: Nais-apper med et foreslått utviklersett (tynn klient, Next.js-mal og Aksel-komponenter), teamets oppsett med selvbetjening i /fleet og Git-deploy fra .nais/fleet (bygget), og utviklerverktøyene
- Identitetsbåndet går på tvers: personens token (OBO) og App-tilgang er bygget, det samme er den signerte headeren fra fleet-gateway. Ende til ende kommer med runtime
- Harness i fleet-runtime: OpenAI Agents SDK for agentøkter og OpenCode for kode. Runtime kaller MCP-servere via fleet-gateway-runtime
Overgang: «Hvorfor kjører agentene ikke på Nais?»

- fleet-control er eneste kilde for servere, ruter, verktøy og agentprofiler. Appen starter en agentkjøring gjennom et asynkront økt-API og får en økt-ID. Resultatet kommer som et artefakt. fleet-runtime bare utfører
- fleet-runtime er en sandkasse for agentkjøringer på eget GKE-cluster. Team tar med enten konfigurasjon for et standard agentoppsett eller sitt eget containerimage. Profilen avgjør om kjøringen er kort og uten tilstand eller en lang økt
- fleet-gateway håndhever per kall: token per MCP-server, verktøyliste, hash-låsing av verktøy, kvote og Pause, og reviderer hvert kall
- fleet-radar er innsyn og revisjon: hver økt, hvert verktøykall og hver endring i fleet-control, samlet med trace-ID. Teamet, eierne og revisorene ser det samme
- Registeret er en offentlig lesekopi av fleet-control
- MCP-servere: teamene eier verktøyene, dataene og risikoen bak dem
- Teamet tar med egen modell. Forslaget er å starte med Vertex AI i teamets eget GCP-prosjekt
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
<p class="subtitle">Agentene kjører for seg selv, adskilt fra Navs apper <span class="chip amber align-middle ml-2">senere</span></p>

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
  </svg>
<FleetRuntimeDemo />
</div>
<p class="footnote tight">Eget cluster for isolasjon · én sandkasse per kjøring · runtime tar alltid kontakt selv</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Detaljer: isolasjon med gVisor eller microVM. fleet-control har en offentlig ingress som bare tar imot maskin-til-maskin-kall. fleet-runtime henter kommandoer og sender status og artefakter tilbake
- Animasjonen er tilpasset fra demoen på nettsiden til agent-substrate/substrate (Apache-2.0). Øktene og tallene er oppdiktet
- Besluttet: fleet-runtime kjører i vårt eget GKE-cluster. Forslag: Agent Substrate, med agent-sandbox som reserve. Valget venter på utprøvingen. Så sier produkteieren ja eller nei
- Trafikk går begge veier (besluttet): runtime kaller også MCP-servere gjennom sin egen Nais-app, fleet-gateway-runtime, med offentlig ingress og bare Entra M2M. Selve løsningen er under utprøving og et forslag. Den krever ROS og en gjennomgang med Digital sikkerhet før produksjon
- Hovedgrunnen er at Nais ikke vil ha det i sine clustere. Behovene for isolasjon peker samme vei
- Grense per kjøring: hver økt er isolert fra de andre og ryddes bort når den er ferdig. Teknisk blir det ett namespace per kjøring
- Nettverket: fleet-control kjører på Nais. Trafikk mellom fleet-control og fleet-runtime går gjennom en offentlig ingress som bare tar imot maskin-til-maskin-kall. fleet-runtime henter kommandoer fra fleet-control, så fleet-control trenger ikke å nå inn i clusteret
- Dokumenterte alternativer, ikke valgt: Pub/Sub som kø mellom dem, et WireGuard-mesh (bare hvis vi drifter det selv) og peering via et nettverkshub
- Vi eier hele clusteret: oppgradering, hendelser og kapasitet. Det står under åpne spørsmål
- Status: runtime, cluster og MCP-piloten venter til kontrollplanet og deploy er ferdige. Valg av sandkasseløsning venter på utprøvingen, så sier produkteieren ja eller nei
- Harness er programmet som styrer agenten i sandkassen. Vi bruker to: OpenAI Agents SDK for agentøkter fra apper og OpenCode for kodearbeid. Begge kobles til på samme måte, så Fleet behandler dem likt. Forhåndsvalg nå; teamets egen harness senere, når den består konformitetstestene. Reglene ligger utenfor harnessen
- Sandkasse: ett felles image som tilpasses automatisk fra byggefilene. Registre: Nais-appene i Nais GAR, imagene for clusteret i et privat Artifact Registry
- Overgang: «Hvordan går et verktøykall fra agenten til MCP-serveren?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Slik henger det sammen</h1>
<p class="subtitle">Fra app i Nais til MCP-servere, gjennom fleet-gateway</p>

::default::
<svg class="dg fleet-overview" viewBox="0 0 880 272" role="img" aria-label="I Nais har team-a og team-b hvert sitt namespace med en app og en MCP-server. Til høyre vises fleet-control, fleet-runtime med fire eksempeløkter og fleet-gateway. Visjon: studio-app i team-a starter en økt i fleet-control. Fleet-runtime henter kjøringen og sender verktøykall til fleet-gateway. Kjører: Fleet-gateway sjekker og logger hvert kall og sender det til riktig MCP-server i Nais. Begge MCP-serverne slipper bare inn trafikk fra fleet-gateway.">
  <defs><marker id="ar-app-mcp" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" class="x"/></marker></defs>
  <rect x="1" y="1" width="418" height="270" rx="10" class="n"/>
  <rect x="461" y="1" width="418" height="270" rx="10" class="fleet-bg"/>
  <g text-anchor="middle">
    <text x="210" y="24" class="h">Nais</text>
    <rect x="21" y="32" width="266" height="94" rx="8" class="q"/>
    <text x="33" y="49" class="s" text-anchor="start" font-weight="600">team-a (namespace)</text>
    <rect x="33" y="68" width="114" height="40" rx="8" class="b"/>
    <text x="90" y="93" class="t">studio-app</text>
    <rect x="158" y="68" width="118" height="40" rx="8" class="b"/>
    <text x="217" y="93" class="t">MCP-server</text>
    <rect x="21" y="142" width="266" height="94" rx="8" class="q"/>
    <text x="33" y="164" class="s" text-anchor="start" font-weight="600">team-b</text>
    <rect x="33" y="183" width="114" height="40" rx="8" class="b"/>
    <text x="90" y="208" class="t">app</text>
    <rect x="158" y="183" width="118" height="40" rx="8" class="b"/>
    <text x="217" y="208" class="t">MCP-server</text>
    <text x="154" y="257" class="s">accessPolicy: bare fleet-gateway slipper inn</text>
  </g>
  <g class="fleet-stack">
    <text x="670" y="24" class="fleet-name" text-anchor="middle">fleet-plattformen</text>
    <rect x="481" y="35" width="378" height="40" rx="8" class="fleet-module"/>
    <text x="495" y="52" class="fleet-name">fleet-control</text>
    <text x="495" y="67">ruter, godkjenninger, økter</text>
    <text x="670" y="90" text-anchor="middle">↓ henter kjøringen</text>
    <rect x="481" y="96" width="378" height="85" rx="8" class="fleet-module"/>
    <text x="495" y="113" class="fleet-name">fleet-runtime</text>
    <g class="fleet-job" style="color: #a78bfa">
      <rect x="495" y="120" width="171" height="23" rx="5"/>
      <text x="506" y="136">økt 01 · team-a</text>
      <rect x="495" y="149" width="171" height="23" rx="5"/>
      <text x="506" y="165">økt 03 · team-a</text>
    </g>
    <g class="fleet-job" style="color: #64b9de">
      <rect x="674" y="120" width="171" height="23" rx="5"/>
      <text x="685" y="136">økt 02 · team-b</text>
      <rect x="674" y="149" width="171" height="23" rx="5"/>
      <text x="685" y="165">økt 04 · team-b</text>
    </g>
    <text x="670" y="196" text-anchor="middle">↓ verktøykall</text>
    <rect x="481" y="203" width="378" height="40" rx="8" class="fleet-module"/>
    <text x="495" y="220" class="fleet-name">fleet-gateway</text>
    <text x="495" y="235">sjekker og logger hvert kall</text>
  </g>
  <g class="fleet-links">
    <path d="M90 68V55H481" class="a" marker-end="url(#ar-app-mcp)"/>
    <path d="M481 223H312" class="a"/>
    <path d="M312 223V88H276" class="a" marker-end="url(#ar-app-mcp)"/>
    <path d="M312 203H276" class="a" marker-end="url(#ar-app-mcp)"/>
    <rect x="435" y="44" width="10" height="22" rx="3" class="w"/>
    <rect x="435" y="212" width="10" height="22" rx="3" class="w"/>
    <text x="374" y="45" class="s x" text-anchor="middle">starter økt</text>
    <text x="374" y="241" class="s x" text-anchor="middle">verktøykall</text>
  </g>
</svg>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
Overgang: «Kan vi i ettertid vise hva agenten gjorde?»

- I forslaget starter appen i Nais en økt i fleet-control. fleet-runtime henter kjøringen og sender verktøykall via gatewayen. fleet-runtime er fortsatt en visjon.
- Hver kjøring får sin egen sandkasse. Agenten bruker teamets egen modell, for eksempel Vertex AI.
- I dag kaller VS Code, Copilot CLI og OpenCode fleet-gateway med brukerens innlogging. Gatewayen får ruter og godkjenninger fra fleet-control, sjekker verktøylisten og logger hvert kall. For økter i fleet-runtime er forslaget en egen rute gjennom fleet-gateway-runtime med Entra M2M.
- Gatewayen sender kallet til riktig MCP-server. Hvert team eier sin server og slipper bare inn trafikk fra fleet-gateway via accessPolicy.
- Hvert team har sitt eget namespace. MCP-serverne slipper bare inn trafikk fra fleet-gateway.
- Pilen fra fleet-gateway til teamenes MCP-servere i Nais viser det som kjører i dag.
- Skissen grupperer Fleet-modulene etter rolle. fleet-control kjører på Nais i dag, som vist på forrige lysbilde.

Fra registrering til første kall i lukket pilot i prod siden 25. november. /fleet krever Nav-innlogging, og fleet-gateway krever naisdevice.

1. Teamet registrerer en MCP-server i /fleet med navn, app, adresse, verktøy og datakategori.
2. fleet-control vurderer endringen. Team copilot godkjenner ny MCP-server, en serverversjon som utvider, ny app eller klient-ID og «På vegne av team». Resten gjør en i teamet alene, med revisjon og varsel.
3. fleet-gateway henter godkjente ruter (`/mcp/<team>/<navn>`) fra fleet-control.
4. Teamet legger inn fleet-gateway i `accessPolicy.inbound` i `nais.yaml` for appen sin.
5. Klienten kaller gatewayen med brukerens innlogging. Gatewayen sjekker verktøylisten og logger hvert kall.

- Kjører: Trekker teamet tilbake serveren i /fleet, forsvinner ruten fra gatewayen.
- Neste: egne regler per verktøykall og agentprofil i gatewayen.
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Vi skal kunne vise hva agenten gjorde</h1>
<p class="subtitle">Én agentøkt, fra start til slutt</p>

::default::
<div class="audit-log">
  <div class="fl-panel audit-panel">
    <div id="audit-log-title" class="fl-top">fleet-radar · økt 01 · team-a · studio-app</div>
    <div id="audit-log-meta" class="audit-meta">bruker-1 · startet 09:14:02 · varighet 41 s</div>
    <table aria-labelledby="audit-log-title" aria-describedby="audit-log-meta">
      <thead>
        <tr><th scope="col">tid</th><th scope="col">steg</th><th scope="col">detalj</th><th scope="col">utfall</th></tr>
      </thead>
      <tbody>
        <tr><td>09:14:02</td><td>økt startet</td><td>studio-app ba om økt via fleet-control</td><td>ok</td></tr>
        <tr><td>09:14:05</td><td>sandkasse klar</td><td>fleet-runtime</td><td>ok</td></tr>
        <tr><td>09:14:07</td><td>modellkall</td><td>teamets modell</td><td>ok</td></tr>
        <tr><td>09:14:12</td><td>verktøykall</td><td>kodeverk.sok via fleet-gateway</td><td>ok</td></tr>
        <tr><td>09:14:15</td><td>verktøykall</td><td>teamkatalog.hent_team</td><td>ok</td></tr>
        <tr class="audit-denied"><td>09:14:18</td><td>verktøykall</td><td>dolly.lag_testperson: ikke i rutens verktøyliste</td><td>avvist</td></tr>
        <tr><td>09:14:26</td><td>utkast levert</td><td>til studio-app</td><td>ok</td></tr>
        <tr><td>09:14:39</td><td>godkjent</td><td>bruker-1 i studio-app, utenom agenten</td><td>ok</td></tr>
        <tr><td>09:14:43</td><td>økt avsluttet</td><td>sandkasse ryddet</td><td>ok</td></tr>
      </tbody>
    </table>
  </div>
  <div class="audit-labels">
    <span>Hvert verktøykall logges <span class="chip green">bygget</span></span>
    <span>Fullt innsyn per økt i fleet-radar <span class="chip amber">neste</span></span>
  </div>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- I dag logger fleet-gateway hvert verktøykall i den lukkede piloten i prod, med bruker, klient, verktøy og utfall.
- Skissen viser én oppdiktet økt. Navn og klokkeslett er oppdiktet.
- Neste: Et fullstendig revisjonsspor per kjøring i fleet-radar er planlagt. Én trace-ID skal knytte sammen oppstart, agent og profil, modell- og verktøykall med utfall, hvilke regler som ble sjekket, hvem som godkjente hva, og avslutning. Revisjon per kjøring er et krav før fleet-runtime går i pilot.
- Et revisjonsspor kan for eksempel vise at en skriveoperasjon måtte godkjennes, eller at et kall ble avvist av en regel.
- Teamet ser sine egne agenter. Eiere og revisorer ser revisjonen for teamene de har ansvar for.
- Det er ikke avklart om vi skal lagre innholdet i prompter og svar eller agentens begrunnelse. Det avhenger av formål, grunnlag og lagringstid.
- KI-forordningen stiller krav til logging og menneskelig tilsyn for høyrisiko-KI (artikkel 12 og 14). En jurist må vurdere hva som gjelder for Navs agenter.
- Overgang: «Hva endrer seg for Aksel Studio med Fleet?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Aksel Studio før og etter Fleet</h1>
<p class="subtitle">Studio beholder domenet. Fleet tar fellesdelene</p>

::default::
<svg class="ba" viewBox="0 0 880 330" role="img" aria-label="Før: nettleser, studio-api med verktøy, forslag, kvote og tokenlagring, studio-ki og modell. Etter: nettleser, studio-api med forslagsflyten og verktøyene som MCP-server, deretter Fleet med fleet-control, fleet-runtime og fleet-gateway, teamets modell ved siden av fleet-runtime, og MCP-serveren nederst.">
  <defs><marker id="ba-ar" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#94a3b8"/></marker></defs>
  <rect x="1" y="1" width="418" height="328" rx="12" class="pane"/>
  <rect x="461" y="1" width="418" height="328" rx="12" class="pane"/>
  <text x="210" y="28" class="ph">Før</text>
  <text x="670" y="28" class="ph">Etter</text>
  <g class="bx">
    <rect x="85" y="44" width="250" height="30" rx="8"/><text x="210" y="64">nettleser</text>
    <rect x="85" y="92" width="250" height="52" rx="8"/><text x="210" y="114" class="b">studio-api</text><text x="210" y="132" class="sm">verktøy, forslag, kvote, tokenlagring</text>
    <rect x="85" y="168" width="250" height="36" rx="8"/><text x="210" y="191" class="b">studio-ki</text>
    <rect x="85" y="232" width="250" height="36" rx="8"/><text x="210" y="255">modell</text>
    <rect x="495" y="44" width="230" height="30" rx="8"/><text x="610" y="64">nettleser</text>
    <rect x="495" y="88" width="230" height="46" rx="8"/><text x="610" y="107" class="b">studio-api</text><text x="610" y="124" class="sm">forslag, verktøy som MCP-server</text>
    <rect x="483" y="146" width="254" height="140" rx="12" class="fb"/>
    <text x="745" y="166" class="fl" text-anchor="start">Fleet</text>
    <rect x="495" y="156" width="230" height="30" rx="8" class="f"/><text x="610" y="176" class="b">fleet-control</text>
    <rect x="495" y="198" width="230" height="30" rx="8" class="f"/><text x="610" y="218" class="b">fleet-runtime</text>
    <rect x="495" y="240" width="230" height="36" rx="8" class="f"/><text x="610" y="263" class="b">fleet-gateway</text>
    <rect x="760" y="198" width="104" height="30" rx="8"/><text x="812" y="218" class="sm">teamets modell</text>
    <rect x="495" y="296" width="230" height="26" rx="8"/><text x="610" y="314" class="sm">MCP-server</text>
  </g>
  <g class="ar" marker-end="url(#ba-ar)">
    <path d="M210 74V92"/><path d="M210 144V168"/><path d="M210 204V232"/>
    <path d="M610 74V88"/><path d="M610 134V156"/><path d="M610 186V198"/><path d="M610 228V240"/><path d="M725 213H760"/><path d="M610 276V296"/>
  </g>
</svg>
<p class="footnote tight">Studio slipper egen kjøretid, tokenlagring og kvote. Forslagene virker som før, og neste team får de samme byggeklossene.</p>

<style>
.ba { display: block; width: 100%; max-width: 900px; height: auto; margin: 0 auto; font-family: Inter, sans-serif; }
.ba .pane { fill: #f8fafc; stroke: #e2e8f0; }
.ba .ph { font: 700 15px Poppins, sans-serif; text-anchor: middle; fill: #0f172a; }
.ba .bx rect { fill: #fff; stroke: #cbd5e1; }
.ba .bx rect.f { fill: #e0ecff; stroke: #2563eb; }
.ba .bx rect.fb { fill: none; stroke: #2563eb; stroke-width: 1.5; stroke-dasharray: 6 4; }
.ba .bx text { font-size: 13px; text-anchor: middle; fill: #0f172a; }
.ba .bx text.b { font-weight: 600; }
.ba .bx text.sm { font-size: 11.5px; fill: #475569; }
.ba .bx text.fl { font: 700 13px Poppins, sans-serif; fill: #2563eb; }
.ba .ar path { stroke: #94a3b8; stroke-width: 1.5; fill: none; }
</style>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Til venstre ser vi hvordan Aksel Studio fungerer i dag. Studio håndterer verktøy, forslag, kvote og tokenlagring selv og bruker studio-ki til modellkall.
- Til høyre ser vi målbildet. Studio beholder forslagsflyten, og brukeren godtar forslag i Studio som før. Studio tilbyr verktøyene som en MCP-server, og Fleet tar seg av kjøringen i en sandkasse per kjøring.
- fleet-gateway og /fleet kjører i en lukket pilot i dag. fleet-runtime er fortsatt en visjon.
- Overgang: «Når Fleet leverer byggeklossene, hvem eier agenten og det den gjør?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Teamet eier agenten. Fleet eier byggeklossene</h1>
<p class="subtitle">Fleet tar ingen juridiske beslutninger på vegne av teamene</p>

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
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Én linje å ta med: teamet som bruker agenten, eier den og det den gjør. Fleet leverer byggeklosser og kontroller
- Dette står i styringsmodellen for Fleet. Den er gjeldende retning, ikke låst
- Teamet publiserer egne endringer med en gang, og alt logges. En ny versjon av en MCP-server som gir mer tilgang (nytt verktøy, høyere risiko, ny datakategori eller endret ROS) går til team copilot for godkjenning. ROS dekker ansattdata og interne data; data om Navs brukere er aldri tillatt i Fleet
- Eierteamet til MCP-serveren har ROS for serveren og bestemmer datakategorien: Åpne data og Interne data. Fortrolige data er planlagt og krever ROS. Piloten bruker syntetiske data, og ingen innbygger- eller saksdata går inn i Copilot
- Fleet, det vil si team copilot, drifter plattformen og eier rekkverkene. Fleet tar ikke juridiske beslutninger og har ikke ansvaret for det agenten gjør
- Nav er behandlingsansvarlig. Vi skriver derfor «teamet har ansvaret for tjenesten», ikke «behandlingsansvar». Ordlyden bør sjekkes med en jurist
- Styring (besluttet): Team copilot godkjenner ny MCP-server, en serverversjon som utvider, ny app eller klient-ID og «På vegne av team». Resten gjør en i teamet alene, med revisjon og varsel. Eierteamet bestemmer hvilke konsumenter (agentprofiler) som får tilgang, som accessPolicy.inbound i Nais. Eierteamet eller plattformteamet kan stoppe en MCP-server. Fjern tilgang og Pause som også stopper kjørende økter er under arbeid. Eiere og revisorer (ledelsen, sikkerhet og internrevisjonen) ser revisjon og rapporter for sine team
- Samme tanke som i Nais: teamene eier sine egne objekter og godkjenner selv. Plattformteamet godkjenner ikke hver endring
- Risikoen styres per verktøy: lesing, skriving, eksterne kall og kjøring på vertsmaskinen. Det avgjør hvem som godkjenner, og oppdatering av ROS
- Et endret verktøy fjernes automatisk til det er godkjent på nytt
- Eiere og revisorer setter ikke egne regler, men leser revisjonsspor og rapporter for teamene de har ansvar for
- Hver fase i veikartet har egne krav til etterlevelse før den regnes som ferdig
- Overgang: «Hvordan ser dette ut for et team i praksis?»
-->

---
layout: default
clicks: 4
---

::header::
<h1 class="text-3xl font-bold">Selvbetjening i /fleet</h1>
<p class="subtitle">En ny versjon som gir mer tilgang, venter på team copilot <span class="chip green align-middle ml-2">lukket pilot i prod</span></p>

::default::
<BrowserWindow url="ki-utvikling.nav.no/fleet" class="fl-win sb-win" role="img" aria-label="/fleet for mitt-team. Teamet ser MCP-serverne sine, sender inn versjon 4 av kodeverk med et nytt verktøy, versjonen venter på team copilot, team copilot godkjenner med hvem og hva, og versjon 4 blir publisert.">
  <div class="fl-grid">
    <nav class="fl-side">
      <small>Team</small>
      <span class="fl-pick">mitt-team ▾</span>
      <span :class="{ on: $clicks !== 1 && $clicks !== 3 }">MCP-servere</span>
      <span :class="{ on: $clicks === 1 }">Send inn en ny versjon</span>
      <small>Team copilot</small>
      <span :class="{ on: $clicks === 3 }">Til godkjenning</span>
    </nav>
    <main class="fl-main sb-main">
      <template v-if="$clicks === 1">
        <div class="fl-head"><h4>kodeverk · Versjon 4</h4></div>
        <div class="fl-card"><b>Verktøy</b>
          <table class="fl-tab"><tr><th>Verktøy</th><th>Risikonivå</th><th></th></tr>
          <tr><td>sok_kode</td><td>Lese</td><td>Uendret</td></tr>
          <tr><td>hent_kodeverk</td><td>Lese</td><td><b>Nytt</b></td></tr></table>
        </div>
        <div class="fl-btns"><u>Send inn</u></div>
      </template>
      <template v-else-if="$clicks === 3">
        <div class="fl-head"><h4>MCP-servere til godkjenning</h4></div>
        <div class="fl-card w"><b>kodeverk · Versjon 4 fra mitt-team</b>
          <p>Sendt inn av Kari Nordmann. Nytt verktøy: <code>hent_kodeverk</code> (Lese).</p>
          <p class="fl-why">Hvem kan godkjenne: team copilot, ikke den som sendte inn.</p>
          <div class="fl-btns"><u>Godkjenn versjon 4</u></div>
        </div>
      </template>
      <template v-else>
        <div class="fl-head"><h4>mitt-team</h4><u>Registrer en MCP-server</u></div>
        <table class="fl-tab">
          <tr><th>MCP-server</th><th>Status</th><th>I bruk</th></tr>
          <tr :class="{ sbhi: $clicks >= 2 }"><td><b>kodeverk</b> <i class="fl-dc">Åpne data</i></td>
            <td><span v-if="$clicks === 2" class="fl-tag w">Ny versjon venter</span><span v-else class="fl-tag ok">Publisert</span></td>
            <td>{{ $clicks >= 4 ? 'Versjon 4' : 'Versjon 3' }}</td></tr>
          <tr><td><b>oppslag</b> <i class="fl-dc">Interne data</i></td><td><span class="fl-tag ok">Publisert</span></td><td>Versjon 1</td></tr>
        </table>
        <div v-if="$clicks === 2" class="fl-card w"><b>Versjon 4 venter på godkjenning</b><p>Et nytt verktøy gir mer tilgang. <span class="fl-tag w">Venter på team copilot</span></p></div>
        <div v-if="$clicks >= 4" class="fl-card"><b>Versjon 4 er publisert</b><p>Godkjent av team copilot. fleet-gateway bruker den nye verktøylisten.</p></div>
      </template>
    </main>
  </div>
</BrowserWindow>
<p class="footnote tight">Uendret eller mindre tilgang publiseres med en gang. Ingen godkjenner sin egen endring.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<style>
.sb-win { height: 18rem !important; width: 920px; max-width: 100%; margin: 0 auto; }
.sb-win .bw-body { font-size: 0.8rem !important; }
.sb-main { gap: 0.6rem !important; padding: 0.9rem 1.1rem !important; }
.sb-main .fl-tab td, .sb-main .fl-tab th { padding: 0.3rem 0.5rem; }
.sbhi td { background: #fffbeb; }
.sb-main .fl-btns { display: flex; justify-content: flex-end; }
.sb-main .fl-btns u { text-decoration: none; background: #1e40af; color: #fff; border-radius: 6px; padding: 0.2rem 0.8rem; }
</style>

<!--
- Klikk gjennom: 1) teamets MCP-servere, 2) send inn Versjon 4 med et nytt verktøy, 3) versjonen venter på team copilot, 4) team copilot godkjenner og ser hvem og hva, 5) Versjon 4 er publisert. Navn og data er oppdiktet; statusordene er de samme som i /fleet
- En ny MCP-server og en versjon som utvider (nye verktøy eller høyere risiko) krever team copilots godkjenning. Uendret eller mindre tilgang publiseres med en gang
- Ingen godkjenner sin egen endring. Unntak: en CI-innsending, der en committer i team copilot kan godkjenne sin egen, revidert som self_approved
- Vil et annet teams agentprofil bruke MCP-serveren, er det teamet bak serveren som gir Tilgang
- Besluttet: selvbetjeningen ligger i my-copilot under /fleet. Du velger team først, som i Nais Console, og siden husker teamet til neste gang
- Sidene kjører i lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice). Teamene og dataene på sliden er oppdiktet
- Oversikten viser hva som venter på teamet: agentprofiler som vil bruke en MCP-server, med «Gi tilgang»
- Besluttet: alle publiserte MCP-servere står i en katalog for alle som er logget inn, med søk og filter på datakategori. Andre team ber eierteamet om tilgang
- Registrering skjer i seks steg: navn, app fra teamets Nais-apper, adresse, verktøy, datakategori, se over og send inn
- Datakategorier: Åpne data og Interne data. Fortrolige data er planlagt og krever ROS. Piloten bruker syntetiske data
- Ikke bygget ennå: verktøyene hentes ikke automatisk, og bruksstatistikk blir en lenke til Grafana
- Besluttet: alle team kan sende inn. En ny versjon av en MCP-server som gir mer tilgang (nytt verktøy, høyere risiko, ny datakategori eller endret ROS) går til team copilot. Andre versjoner publiseres med en gang. Alt logges
- «En i teamet, som Nais»: et medlem av teamet oppretter Repo-tilgang, App-tilgang og utvidelse av en agentprofil alene. Alt revideres, og teamet varsles. Team copilot godkjenner ny MCP-server, en serverversjon som utvider, ny app eller klient-ID og profiler «På vegne av team»
- Ingen godkjenner sin egen endring, heller ikke team copilot og heller ikke i dev. Unntak: CI-innsendinger der en committer i team copilot godkjenner sin egen, revidert som self_approved
- På tvers av team: vil et annet teams profil bruke en MCP-server, må teamet som eier serveren gi tilgang
- Git-deploy: teamet legger .nais/fleet/*.yaml i repoet og legger til uses: navikt/copilot/.github/workflows/fleet-deploy.yaml@v1 med cluster: dev-gcp. En PR gir prøvekjøring, main publiserer. Prod er stengt til vi åpner det (status 8.12)
- Skills og MCP Apps blokkeres til de er godkjent
- Sliden viser siden for eierteamet mens versjon 4 venter på team copilot, fordi den legger til et verktøy. Data er oppdiktet. Kjører i lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice)
- Siden gir kodebiten til nais.yaml som slipper inn fleet-gateway. Fleet kan ikke sjekke dette selv ennå
- Skills og MCP Apps: gatewayen blokkerer Skills og MCP Apps til de er godkjent. MCP Apps låses på digest, mens Skills alltid henter nyeste godkjente versjon
- Innsyn og revisjon: i dag logger fleet-gateway hvert verktøykall med bruker, klient, verktøy og utfall. Neste steg er fleet-radar med fullt innsyn per agentøkt (hvem som spurte, fra hvilken app, hvilken agent og profil, hvert modell- og verktøykall, hvilke regler som ble sjekket, hvem som godkjente, én trace-ID gjennom hele økten). Teamet, eierne og revisorene ser det samme. Om innholdet i prompter og svar skal lagres, er ikke bestemt
- Eierteamet kan fjerne tilgangen til en MCP-server uten godkjenning fra andre. Er feilen i koden, ruller teamet tilbake appen i Nais. Plattformteamet har Pause i fleet-gateway
- Overgang: «Men hvem er egentlig hvem når agenten kaller et verktøy?»
-->

---
layout: default
clicks: 5
---

::header::
<h1 class="text-3xl font-bold">Hvem er hvem i et verktøykall</h1>
<p class="subtitle">Hvert ledd viser hvem det er, og personens token blir i Fleet</p>

::default::
<ol class="idc" aria-label="Kjeden fra person til MCP-server">
  <li :class="{ on: $clicks >= 1 }"><span class="i-carbon-user idc-ic" /><b>Person</b><p>OBO-token fra appen ved hver handling</p><span class="chip green">bygget</span></li>
  <li :class="{ on: $clicks >= 2 }"><span class="i-carbon-application-web idc-ic" /><b>Appen som bestiller</b><p>Entra klient-ID med App-tilgang</p><span class="chip green">bygget</span></li>
  <li :class="{ on: $clicks >= 3 }"><span class="i-carbon-container-software idc-ic" /><b>Kjøring</b><p>Egen identitet mot Fleets proxyer, aldri mot GitHub</p><span class="chip amber">kommer</span></li>
  <li :class="{ on: $clicks >= 4 }"><span class="i-carbon-gateway idc-ic" /><b>fleet-gateway</b><p>Sjekker Tilgang og risiko ved hvert kall, feiler lukket</p><span class="chip green">bygget</span></li>
  <li :class="{ on: $clicks >= 5 }"><span class="i-carbon-tool-kit idc-ic" /><b>Appen bak MCP-serveren</b><p>Ser personen og en signert header om at en agent kaller</p><span class="chip green">bygget</span></li>
</ol>
<div class="idc-foot">
  <p><span class="chip amber">neste</span> «På vegne av team» med apptoken uten person. Ingen MCP før agentidentiteten er løst</p>
  <p><span class="chip red">forslag</span> Én Entra-identitet per agentprofil</p>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<style>
.idc { list-style: none; margin: 0.6rem auto 0 !important; padding: 0 !important; display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.9rem; max-width: 1080px; }
.idc li { position: relative; margin: 0 !important; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.35rem; padding: 0.9rem 0.6rem; border: 1px solid #e2e8f0; border-radius: 12px; background: #fff; opacity: 0.35; transition: opacity .4s, border-color .4s, box-shadow .4s; }
.idc li.on { opacity: 1; border-color: #2563eb; box-shadow: 0 0 0 3px rgb(37 99 235 / 0.12); }
.idc li:not(:last-child)::after { content: '→'; position: absolute; right: -0.85rem; top: 2.1rem; color: #94a3b8; font-size: 1.1rem; }
.idc-ic { font-size: 1.8rem; color: #2563eb; }
.idc .chip { margin-top: auto; }
.idc b { font-size: 0.95rem; line-height: 1.25; }
.idc p { margin: 0 !important; font-size: 0.8rem; line-height: 1.35; color: #334155; min-height: 3.3em; }
.idc-foot { max-width: 1080px; margin: 1.3rem auto 0; display: flex; flex-direction: column; gap: 0.5rem; }
.idc-foot p { margin: 0 !important; font-size: 0.88rem; color: #334155; display: flex; align-items: center; gap: 0.6rem; }
</style>

<!--
- Klikk gjennom kjeden ett ledd om gangen
- Person: appen sender et ferskt OBO-token ved hver brukerhandling. Bare for «På vegne av person». Tilgangen er profilens Tilgang snittet med personens egen
- Appen som bestiller: Entra klient-ID, koblet til profilen med App-tilgang. «På vegne av team» bruker apptokenet uten person, og teamet står ansvarlig. Det er neste steg, og i piloten bare lesing
- Kjøring: sandkassen har sin egen runtime-identitet mot Fleets proxyer, aldri mot GitHub. Ingenting kjører ende til ende før runtime finnes
- fleet-gateway sjekker profilens Tilgang og risiko ved hvert kall og feiler lukket
- Mot MCP-serveren: headeren Fleet-Agent-Assertion, en kortlivet JWT signert av fleet-gateway (60 sekunder, med profil, profiltype og team). Agenten har ingen egen Entra-app. MCP-serveren ser både personen (OBO) og at det er et agentkall. For skriveverktøy godtas hver assertion bare én gang
- Personens token forlater aldri fleet-control og fleet-gateway. Sandkassen ser det aldri. I fase 1 bare innenfor tokenets levetid, uten lagret refresh-token
- Trafikklys: OBO, assertion, feiler lukket og agentinngangen er bygget i koden. Apptoken uten person og sertifikatbinding er neste. Én Entra-identitet per profil (Entra Agent ID) er et forslag, ikke besluttet
- Besluttet: «På vegne av team» får ingen MCP før agentidentiteten er løst, og er bare lesing i piloten
- Overgang: «Hva agenten får gjøre, står i agentprofilen.»
-->

---
layout: default
clicks: 5
---

::header::
<h1 class="text-3xl font-bold">Agentprofilen sier hva agenten får gjøre</h1>
<p class="subtitle">Agenten kan ikke gi seg selv tilgang <span class="chip amber align-middle ml-2">under arbeid</span></p>

::default::
<div class="pf">
  <div class="pf-card" aria-hidden="true">
    <div class="pf-top"><span class="i-carbon-bot" /> <b>studio-designer</b><small>Agentprofil</small></div>
    <ul>
      <li :class="{ on: $clicks === 1 }"><span class="i-carbon-user" /> på vegne av</li>
      <li :class="{ on: $clicks === 2 }"><span class="i-carbon-tool-kit" /> verktøy</li>
      <li :class="{ on: $clicks === 3 }"><span class="i-carbon-warning-alt" /> risiko</li>
      <li :class="{ on: $clicks === 4 }"><span class="i-carbon-meter" /> kvote</li>
      <li :class="{ on: $clicks === 5 }"><span class="i-carbon-checkmark-outline" /> godkjenning</li>
    </ul>
  </div>
  <div class="pf-rows">
    <div class="pf-row" :class="{ on: $clicks === 1, dim: $clicks > 0 && $clicks !== 1 }">
      <span class="i-carbon-user pf-ic" /><div><b>På vegne av</b><p>en person, med personens egen tilgang</p></div>
      <div class="pf-tog"><span class="sel">person</span><span>team</span></div>
    </div>
    <div class="pf-row" :class="{ on: $clicks === 2, dim: $clicks > 0 && $clicks !== 2 }">
      <span class="i-carbon-tool-kit pf-ic" /><div><b>Verktøy</b><p><code>hent_komponent</code>, <code>sok_ikoner</code></p></div>
      <div class="pf-tag">aksel-mcp</div>
    </div>
    <div class="pf-row" :class="{ on: $clicks === 3, dim: $clicks > 0 && $clicks !== 3 }">
      <span class="i-carbon-warning-alt pf-ic" /><div><b>Risiko</b><p>høyst lese</p></div>
      <div class="pf-scale"><span class="sel">lese</span><span>foreslå</span><span>skrive</span></div>
    </div>
    <div class="pf-row" :class="{ on: $clicks === 4, dim: $clicks > 0 && $clicks !== 4 }">
      <span class="i-carbon-meter pf-ic" /><div><b>Kvote</b><p>30 kall per minutt, 4 samtidige</p></div>
      <div class="pf-meter"><i style="width: 30%" /></div>
    </div>
    <div class="pf-row tall" :class="{ on: $clicks === 5, dim: $clicks > 0 && $clicks !== 5 }">
      <span class="i-carbon-checkmark-outline pf-ic" /><div><b>Hvem godkjenner</b>
        <ul class="pf-who">
          <li>Ny eller utvidet MCP-server, ny app, «På vegne av team»: <b>team copilot</b></li>
          <li>Et annet teams MCP-server: <b>det teamet</b></li>
          <li>Resten: en i teamet selv. Ingen godkjenner egen endring</li>
        </ul>
      </div>
    </div>
  </div>
</div>
<p class="footnote tight">fleet-gateway sjekker profilen ved hvert verktøykall.</p>

<style>
.pf { display: grid; grid-template-columns: 250px 1fr; gap: 1.5rem; max-width: 1000px; margin: 0 auto; align-items: center; }
.footnote { margin-top: 0.4rem !important; }
.pf-card { border-radius: 14px; border: 2px solid #2563eb; background: #eff6ff; padding: 1rem 1.1rem; }
.pf-top { display: grid; grid-template-columns: auto 1fr; column-gap: 0.5rem; align-items: center; margin-bottom: 0.7rem; }
.pf-top > span { font-size: 1.8rem; color: #2563eb; grid-row: span 2; }
.pf-top b { font-family: 'JetBrains Mono', monospace; font-size: 0.95rem; color: #0f172a; }
.pf-top small { font-family: Inter, sans-serif; font-size: 0.75rem; color: #475569; }
.pf-card ul { list-style: none; margin: 0 !important; padding: 0 !important; }
.pf-card li { display: flex; gap: 0.5rem; align-items: center; font-size: 0.85rem; padding: 0.3rem 0.4rem; margin: 0 !important; border-radius: 6px; color: #1e3a8a; transition: background .3s; }
.pf-card li.on { background: #fff; box-shadow: inset 3px 0 0 #2563eb; }
.pf-rows { display: flex; flex-direction: column; gap: 0.3rem; }
.pf-row { display: grid; grid-template-columns: 2rem 1fr 13rem; align-items: center; gap: 0.75rem; border: 1px solid #e2e8f0; border-radius: 10px; background: #fff; padding: 0.2rem 0.8rem; transition: opacity .3s, border-color .3s, box-shadow .3s; }
.pf-row.tall { grid-template-columns: 2rem 1fr; }
.pf-row.on { border-color: #2563eb; box-shadow: 0 0 0 3px rgb(37 99 235 / 0.15); }
.pf-row.dim { opacity: 0.4; }
.pf-ic { font-size: 1.35rem; color: #2563eb; }
.pf-row b { font-size: 0.88rem; line-height: 1.3; }
.pf-row p { margin: 0 !important; font-size: 0.8rem; line-height: 1.3; color: #334155; }
.pf-row code { font-size: 0.75rem; }
.pf-tog, .pf-scale { display: flex; border: 1px solid #cbd5e1; border-radius: 999px; overflow: hidden; font-size: 0.75rem; }
.pf-tog span, .pf-scale span { flex: 1; text-align: center; padding: 0.15rem 0; color: #64748b; }
.pf-tog .sel, .pf-scale .sel { background: #2563eb; color: #fff; font-weight: 600; }
.pf-tag { justify-self: start; font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; border: 1px solid #cbd5e1; border-radius: 6px; padding: 0.1rem 0.5rem; }
.pf-meter { height: 0.6rem; border-radius: 999px; background: #e2e8f0; overflow: hidden; }
.pf-meter i { display: block; height: 100%; background: #2563eb; }
.pf-who { margin: 0.15rem 0 0 0 !important; padding-left: 1rem !important; font-size: 0.8rem; color: #334155; }
.pf-who li { margin: 0 !important; line-height: 1.3; }
.pf-who b { font-size: 0.8rem; }
</style>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Klikk gjennom egenskapene. Verdiene er fra eksempelprofilen studio-designer i utviklerdelen
- På vegne av: «På vegne av person» gir personens tilgang snittet med profilen. «På vegne av team» kan foreløpig bare lese og bruker ikke MCP
- Risiko: profilen setter høyeste risiko, lese, foreslå eller skrive. En profil på vegne av person får i dag høyst lese; skriving kommer
- Hvem godkjenner: team copilot godkjenner ny MCP-server, en serverversjon som utvider, ny app og «På vegne av team». Vil profilen bruke et annet teams MCP-server, må det teamet gi tilgang. Resten gjør en i teamet alene, med revisjon og varsel. Ingen godkjenner sin egen endring
- Spørsmålet vi får: hva hindrer agenten i å bare gjøre kallet selv, før eierteamet har gitt tilgang?
- Bare en person på eierteamet kan registrere eller endre MCP-servere. fleet-control krever et personlig token med medlemskap i teamet. Apptokener får 401, og agenter og apper blir avvist. Agentprofiler er ikke i bruk i produksjon ennå
- Ingen omvei: MCP-serverne godtar bare kall fra fleet-gateway, med et token for den innloggede personen. accessPolicy.inbound slipper bare inn fleet-gateway. Begge deler kjører i produksjon
- I dag kjenner fleet-gateway bare brukeren. Den logger inn personen og bytter tokenet (OBO) for hver MCP-server. En agent i VS Code, Copilot CLI eller OpenCode har derfor brukerens egne rettigheter, ikke flere. MCP-serveren ser brukerens identitet og håndhever rettighetene selv
- Bare mennesker godkjenner. En ny MCP-serverversjon som gir mer tilgang, eller som endrer datakategori eller ROS, går i prod til godkjenning hos team copilot (plattformteamet). Det kjører i lukket pilot i prod siden 25. november. /fleet krever Nav-innlogging, og fleet-gateway krever naisdevice
- Pause per kjøring venter på runtime
- Neste: Bare personer på eierteamet skal kunne opprette agentprofiler og gi tilgang. Agenten får en identitet atskilt fra brukeren, og fleet-gateway sjekker agentprofilen for hvert verktøykall. I produksjon skal fleet-runtime stenge all trafikk ut unntatt til fleet-gateway. Dette er ikke bygget ennå
- Overgang: «Hva når agenten forbereder noe viktig, som et etterlevelsesvar eller en PR?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Agenten foreslår, mennesket bestemmer</h1>
<p class="subtitle">Agenten lager utkastet. Brukeren godkjenner i løsningen, med egen innlogging</p>

::default::
<div class="mx-auto my-auto w-full max-w-xl">
  <BrowserWindow url="etterlevelse" class="fl-win !h-60" role="img" aria-label="Støtte til etterlevelse. En innlogget bruker ser agentens utkast om sletting av personopplysninger, med kildene nais.yaml, slettejobb.kt og Behandlingskatalogen. Brukeren kan velge Rediger eller Godkjenn.">
    <div class="fl-grid">
      <div class="fl-side !p-3"><strong>min-app</strong><span class="on">Krav</span></div>
      <div class="fl-main justify-center !gap-3 !px-5 !text-sm">
        <div class="fl-head"><h4>Støtte til etterlevelse</h4><span class="fl-tag neu">Innlogget som deg</span></div>
        <div class="fl-card w !p-3">
          <b>Utkast fra agent</b>
          <p>Krav: Personopplysninger slettes etter fastsatt tid. Oppfylt av slettejobb.</p>
          <div class="flex items-center gap-1 text-xs">Kilder <span class="fl-dc !text-xs">nais.yaml</span><span class="fl-dc !text-xs">slettejobb.kt</span><span class="fl-dc !text-xs">Behandlingskatalogen</span></div>
        </div>
        <div class="fl-head justify-end gap-2"><span class="fl-btn">Rediger</span><u>Godkjenn</u></div>
      </div>
    </div>
  </BrowserWindow>
  <p class="footnote tight">Godkjenningen går rett til løsningen, utenom agenten.</p>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Spørsmålet: hvordan sikrer vi at et menneske faktisk har bestemt, når agenten har gjort forarbeidet, for eksempel for et svar i Støtte til etterlevelse eller en PR?
- Skissen bygger på eksempelet Støtte til etterlevelse fra starten. Utkastet om slettejobben og kildehenvisningene er oppdiktet.
- Agenten lager et forslag. Brukeren åpner forslaget i løsningen og ser kildene og nøyaktig hva agenten foreslår. Brukeren bestemmer i løsningens eget skjermbilde, med egen innlogging og vanlige regler for godkjenning. Kallet går direkte fra brukeren til løsningen, utenom agenten
- Alt som går gjennom fleet-gateway, er agenttrafikk. Tokenet viser hvilken app som ber om tilgang, og det kan ikke forfalskes. Løsningen kan derfor avvise godkjenninger som kommer via gatewayen
- Neste: Løsningen avviser godkjenninger via fleet-gateway. MCP-serveren registrerer bare verktøy som leser eller foreslår for denne ruten, og fleet-gateway slipper bare gjennom dem. Gatewayen kan skjule og avvise verktøy over «Foreslår». Andre ruter beholder verktøy som endrer, med spørsmål til brukeren først, og ber om smale rettigheter per rute i stedet for alt
- Besluttet: skrivekall godkjennes i teamets egen app. Forespørselen kommer i øktens hendelsesstrøm, appen viser den, og godkjenningen sendes med brukerens ferske OBO-token, bundet til argumentene. fleet-gateway håndhever. Sluttbrukeren går aldri til /fleet
- Forslaget lagres med ID og kontrollsum. Revisjonen kobler forslaget til agentøkten som laget det
- Status: risikoklasser per verktøy finnes i Fleet i dag, men styrer bare godkjenning. Sperrene på sliden er neste steg
- Grense: data om Navs brukere (innbyggere og saksdata) er aldri tillatt i Fleet
- Overgang: «Hvordan ser dette ut fra utviklerens stol? Vi tar Aksel Studio.»
-->

---
layout: default
clicks: 2
---

::header::
<h1 class="text-3xl font-bold">Fra utviklerens stol: oppsett i Git</h1>
<p class="subtitle">Aksel Studio legger tre filer i repoet <span class="chip green align-middle ml-2">bygget, i dev</span></p>

::default::
<BrowserWindow url="github.com/navikt/aksel-studio" class="fl-win repo-win" role="img" aria-label="repoet til Aksel Studio. Til venstre et filtre med appfiler og tre Fleet-filer. Til høyre innholdet i filen som er valgt: agentprofilen, App-tilgangen og workflowen for deploy.">
  <div class="fl-grid repo-grid">
    <nav class="fl-side repo-tree">
      <small>aksel-studio</small>
      <span class="dim"><i class="i-carbon-folder" /> src</span>
      <span class="dim"><i class="i-carbon-document" /> package.json</span>
      <span class="dim"><i class="i-carbon-document" /> .nais/app.yaml</span>
      <span class="dir"><i class="i-carbon-folder-open" /> .nais/fleet</span>
      <span class="f" :class="{ on: $clicks === 0 }"><i class="i-carbon-document" /> studio-designer.yaml</span>
      <span class="f" :class="{ on: $clicks === 1 }"><i class="i-carbon-document" /> studio-api.yaml</span>
      <span class="dir"><i class="i-carbon-folder-open" /> .github/workflows</span>
      <span class="f" :class="{ on: $clicks >= 2 }"><i class="i-carbon-document" /> fleet.yaml</span>
    </nav>
    <main class="repo-file">
<div v-if="$clicks === 0">
<div class="gh-head"><b>studio-designer.yaml</b><small>YAML · 11 linjer</small></div>

```yaml {lines:true}
apiVersion: fleet.nav.no/v1alpha1
kind: AgentProfile
metadata: {name: studio-designer, namespace: aksel}
spec:
  principal: Delegated   # På vegne av person
  grants:
    - serverRef: {group: fleet.nav.no, kind: MCPServer,
                  namespace: aksel, name: aksel-mcp}
      allowedTools: [hent_komponent, sok_ikoner]
      maxRisk: Read      # skriving kommer
  quota: {maxInFlight: 4, requestsPerMinute: 30}
```

</div>
<div v-else-if="$clicks === 1">
<div class="gh-head"><b>studio-api.yaml</b><small>YAML · 7 linjer</small></div>

```yaml {lines:true}
apiVersion: fleet.nav.no/v1alpha1
kind: WorkloadBinding
metadata: {name: studio-api, namespace: aksel}
spec:
  profileRef: {name: studio-designer}
  workloads:
    - {cluster: dev-gcp, namespace: aksel, app: studio-api}
```

</div>
<div v-else>
<div class="gh-head"><b>fleet.yaml</b><small>YAML · 5 linjer</small></div>

```yaml {lines:true}
jobs:
  fleet:
    uses: navikt/copilot/.github/workflows/fleet-deploy.yaml@v1
    with: {cluster: dev-gcp}
    permissions: {id-token: write, contents: read}
```

</div>
    </main>
  </div>
</BrowserWindow>
<p class="footnote tight">PR: plan (hva endres) · main: apply</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<style>
.repo-win { height: 19rem !important; width: 980px; max-width: 100%; margin: 0 auto; }
.repo-win .bw-body { font-size: 0.85rem !important; }
.repo-grid { grid-template-columns: 210px 1fr !important; }
.repo-tree { font-family: 'JetBrains Mono', monospace; font-size: 0.72rem; gap: 0.2rem !important; }
.repo-tree .dim { color: #94a3b8; }
.repo-file { padding: 0.9rem 1.1rem; }
.repo-tree span { display: flex; align-items: center; gap: 0.35rem; }
.repo-tree .f { padding-left: 1.2rem; }
.repo-tree .dir { color: #334155; }
.repo-file { padding: 0 !important; }
.gh-head { display: flex; align-items: baseline; gap: 0.6rem; padding: 0.55rem 1rem; border-bottom: 1px solid #e2e8f0; background: #f8fafc; }
.gh-head b { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; }
.gh-head small { font-size: 0.72rem; color: #64748b; }
.repo-file :deep(.slidev-code-wrapper), .repo-file :deep(pre), .repo-file pre { background: transparent !important; border-radius: 0 !important; margin: 0 !important; }
.repo-file pre { font-size: 0.78rem !important; line-height: 1.5 !important; padding: 0.6rem 1rem !important; }
.repo-file :deep(.line::before) { color: #94a3b8 !important; }
</style>

<!--
- Nå går vi fra brukeren til utvikleren i Aksel Studio. Klikk gjennom de tre filene. Navnene (aksel, studio-api, aksel-mcp og verktøyene) er oppdiktet
- Agentprofilen: «På vegne av person» (Delegated), hvilke MCP-servere og verktøy, høyeste risiko og kvote. Agenten kan aldri mer enn personen. En profil «På vegne av person» kan i dag bare få maxRisk: Read. Skriveverktøy som lagre_prototype kommer
- App-tilgang knytter appen studio-api i Nais til profilen. fleet-control slår opp klient-ID-en selv; teamet skriver den ikke
- Workflowen er én jobb med cluster: dev-gcp. En PR viser planen, altså hva som endres, i sjekken. Main gjør apply. Prod er stengt til vi åpner det
- En i teamet publiserer endringene alene, som i Nais. En ny app krever team copilot, og et annet teams MCP-server krever samtykke fra det teamet. Ingen godkjenner sin egen endring
- Modell og budsjett per profil står ikke i profilen ennå. Budsjettet for en økt settes av Fleet
- Overgang: «Når profilen er publisert, kan appen starte en agentøkt.»
-->

---
layout: default
clicks: 2
---

::header::
<h1 class="text-3xl font-bold">Next.js: serveren starter agentøkten</h1>
<p class="subtitle">En route handler bytter token og kaller fleet-control. Nettleseren ser bare resultatet</p>

::default::
<div class="vs">
<EditorWindow title="aksel-studio" path="app › api › agent › route.ts" :active="$clicks >= 2 ? 1 : 0" :tabs="[{ name: 'route.ts · fetch', chip: 'virker' }, { name: 'route.ts · fleet-client', chip: 'kommer', chipColor: 'amber' }]">
<div v-if="$clicks < 2" class="code" :class="{ dim: $clicks === 1, 'hl-a': $clicks === 1 }">

```ts {lines:true}
const PROFIL = { kind: 'AgentProfile', name: 'studio-designer' }

export async function POST(req: Request) {
  const { navn, text } = await req.json()
  const obo = await requestOboToken(getToken(req)!, FLEET_AUDIENCE)
  const res = await fetch(FLEET + SESSIONS, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${obo.token}`,
      'Idempotency-Key': req.headers.get('Idempotency-Key')!,
    },
    body: JSON.stringify({ kind: 'AgentSession', metadata: { name: navn },
                           spec: { agentProfile: PROFIL, message: { text } } }),
  })
  return Response.json(await res.json(), { status: res.status })
}
```

</div>
<div v-else class="code dim hl-b">

```ts {lines:true}
import { createSession } from '@navikt/fleet-client'

export async function POST(req: Request) {
  const { navn, text } = await req.json()
  const okt = await createSession(req, { navn, profile: 'studio-designer', text })
  return Response.json(okt)
}
```

</div>
</EditorWindow>
<BrowserWindow url="aksel-studio">
  <div class="st-chat">
    <p class="me">Lag en prototype av skjemaet.</p>
    <p class="status" :class="{ insp: $clicks >= 1 }">Agenten jobber …</p>
  </div>
</BrowserWindow>
<svg v-if="$clicks >= 1" class="vs-link" aria-hidden="true"><line x1="54%" :y1="$clicks >= 2 ? '42%' : '35%'" x2="64%" y2="31%" /></svg>
</div>
<p class="footnote tight">Vi lager ikke eget SDK. Vi gir en tynn klient, en Next.js-mal og Aksel-komponenter.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<style>
.vs { display: grid; grid-template-columns: 1.25fr 1fr; gap: 2.2rem; max-width: 1120px; margin: 0 auto; position: relative; }
.vs .editor-window, .vs .browser-window { height: 20rem; }
.vs pre { font-size: 0.62rem !important; line-height: 1.55 !important; padding: 0.5rem 0.8rem !important; }
.vs :deep(.line::before) { color: #94a3b8 !important; }
.vs .code :deep(.line) { display: inline-block; width: 100%; transition: background .3s; }
.vs .code.dim :deep(.line) { opacity: 0.45; }
.vs .code :deep(.line.hl) { opacity: 1; background: #fef9c3; }
.st-chat { display: flex; flex-direction: column; gap: 0.55rem; padding: 0.9rem; font-size: 0.8rem; height: 100%; }
.st-chat p { margin: 0 !important; }
.st-chat .me { align-self: flex-end; background: #e0ecff; border-radius: 10px; padding: 0.35rem 0.7rem; }
.st-chat .bot { align-self: flex-start; background: #f1f5f9; border-radius: 10px; padding: 0.35rem 0.7rem; }
.st-chat .status { align-self: flex-start; color: #475569; font-style: italic; padding: 0.3rem 0.6rem; }
.st-chat .card { border: 1px solid #f59e0b; background: #fffbeb; border-radius: 10px; padding: 0.45rem 0.7rem; }
.st-chat .card b { display: block; }
.st-chat .ghost { visibility: hidden; }
.insp { outline: 2px dashed #2563eb; outline-offset: 3px; }
.vs-link { position: absolute; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none; }
.vs-link line { stroke: #2563eb; stroke-width: 1.5; stroke-dasharray: 5 4; }
</style>
<style>
.hl-a :deep(.line:nth-child(n+5):nth-child(-n+14)) { opacity: 1; background: #fef9c3; }
.hl-b :deep(.line:nth-child(5)) { opacity: 1; background: #fef9c3; }
</style>

<!--
- Next.js-appen har en route handler (BFF). Nettleseren snakker aldri med fleet-control
- 1: Designeren er logget inn i Aksel Studio. studio-api bytter designerens token (OBO) til et token for fleet-control
- 2: studio-api sender POST med profilen og første melding, og kan sette en tittel. Idempotency-Key er bygget for opprettelse, meldinger og beslutninger: samme kropp med samme nøkkel gir samme svar på nytt, en annen kropp med samme nøkkel gir 409. Vedlegg støttes ikke ennå
- 3: fleet-control sjekker App-tilgangen og at profilen er publisert. Så bytter fleet-control tokenet videre til fleet-gateway og lagrer det kryptert på kjøringen. Tokenet lever aldri lenger enn kjøringen
- Klikk: svaret er økten med status Running (en kjøring er i kø eller går). Svaret har også createdBy (personen) og orderer (appen). Navnet er unikt i namespacet; et navn som finnes, gir 409
- API-et for økter finnes i fleet-control. Selve kjøringen i fleet-runtime kommer: runtime venter
- Til høyre: det designeren ser i Aksel Studio. Klikk 1 markerer tokenbyttet og kallet, som gir statusen «Agenten jobber …»
- Klikk 2: samme kall med en tynn TypeScript-klient, @navikt/fleet-client: createSession, sendMessage, events() og approve. Den kommer (trinn 2), og navnene er et forslag
- Vi lager ikke eget SDK eller agentrammeverk. Vi gir en tynn klient, en Next.js-mal og Aksel-komponenter
- Kotlin og Ktor: samme kall, med strømmen som Flow<FleetEvent> (forslag)
- Det enkle tilfellet: en app med et standard MCP-SDK kaller verktøy rett gjennom fleet-gateway, uten agentøkt
- Overgang: «Appen åpner så strømmen til chatten.»
-->

---
layout: default
clicks: 3
---

::header::
<h1 class="text-3xl font-bold">Next.js: chatten leser strømmen</h1>
<p class="subtitle">Nettleseren går via route handleren, aldri rett til fleet-control</p>

::default::
<div class="vs">
<EditorWindow title="aksel-studio" path="app › studio › chat.tsx" :tabs="[{ name: 'chat.tsx', chip: 'strøm bygget' }]">
<div class="code" :class="{ dim: $clicks > 0, ['h' + $clicks]: true }">

```tsx {lines:true}
'use client'
export function Chat({ navn }: { navn: string }) {
  useEffect(() => {
    const src = new EventSource(`/api/agent/${navn}/events`)
    src.onmessage = (m) => {
      const e = JSON.parse(m.data)
      if (e.type === 'message.completed') addMessage(e.data)
      if (e.type === 'input.requested') setRequest(e.data)
      if (e.type === 'session.closed') setClosed(e.data.reason)
    }
    return () => src.close()
  }, [navn])
  return <AgentChat messages={messages} onSend={send}>
    {request && <ApprovalCard request={request} />}
  </AgentChat>
}
```

</div>
</EditorWindow>
<BrowserWindow url="aksel-studio">
  <div class="st-chat">
    <p class="me">Lag en prototype av skjemaet.</p>
    <p class="bot" :class="{ insp: $clicks === 1 }">Jeg bygger prototypen med Aksel-komponenter …</p>
    <div class="card" :class="{ insp: $clicks === 2, ghost: $clicks < 2 }"><b>Agenten vil lagre <span class="chip amber">kommer</span></b><span>lagre_prototype · Godkjenn / Avvis</span></div>
    <p class="bot" :class="{ insp: $clicks === 3, ghost: $clicks < 3 }">Prototypen er klar: tre sider.</p>
  </div>
</BrowserWindow>
<svg v-if="$clicks >= 1" class="vs-link" aria-hidden="true"><line x1="54%" :y1="['', '33%', '47%', '40%'][$clicks]" x2="63%" :y2="['', '31%', '48%', '64%'][$clicks]" /></svg>
</div>
<p class="footnote tight">Bygget: message.completed og session.closed. AgentChat og ApprovalCard er foreslåtte Aksel-komponenter.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<style>
.vs { display: grid; grid-template-columns: 1.25fr 1fr; gap: 2.2rem; max-width: 1120px; margin: 0 auto; position: relative; }
.vs .editor-window, .vs .browser-window { height: 20rem; }
.vs pre { font-size: 0.62rem !important; line-height: 1.55 !important; padding: 0.5rem 0.8rem !important; }
.vs :deep(.line::before) { color: #94a3b8 !important; }
.vs .code :deep(.line) { display: inline-block; width: 100%; transition: background .3s; }
.vs .code.dim :deep(.line) { opacity: 0.45; }
.vs .code :deep(.line.hl) { opacity: 1; background: #fef9c3; }
.st-chat { display: flex; flex-direction: column; gap: 0.55rem; padding: 0.9rem; font-size: 0.8rem; height: 100%; }
.st-chat p { margin: 0 !important; }
.st-chat .me { align-self: flex-end; background: #e0ecff; border-radius: 10px; padding: 0.35rem 0.7rem; }
.st-chat .bot { align-self: flex-start; background: #f1f5f9; border-radius: 10px; padding: 0.35rem 0.7rem; }
.st-chat .status { align-self: flex-start; color: #475569; font-style: italic; padding: 0.3rem 0.6rem; }
.st-chat .card { border: 1px solid #f59e0b; background: #fffbeb; border-radius: 10px; padding: 0.45rem 0.7rem; }
.st-chat .card b { display: block; }
.st-chat .ghost { visibility: hidden; }
.insp { outline: 2px dashed #2563eb; outline-offset: 3px; }
.vs-link { position: absolute; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none; }
.vs-link line { stroke: #2563eb; stroke-width: 1.5; stroke-dasharray: 5 4; }
</style>
<style>
.h1 :deep(.line:nth-child(n+4):nth-child(-n+6)) { opacity: 1; background: #fef9c3; }
.h2 :deep(.line:nth-child(8)) { opacity: 1; background: #fef9c3; }
.h3 :deep(.line:nth-child(7)) { opacity: 1; background: #fef9c3; }
</style>

<!--
- Klikk 1: strømmen gir ny tekst i chatten. Klikk 2: input.requested gir godkjenningskortet (kommer). Klikk 3: message.completed gir det ferdige svaret
- Nettleseren leser strømmen gjennom route handleren, som videresender SSE fra fleet-control med brukerens token. EventSource sender Last-Event-ID selv ved gjenoppkobling
- AgentChat og ApprovalCard er foreslåtte Aksel-komponenter
- En ny melding mens en kjøring går eller en godkjenning venter, gir 409
- Uten Accept: text/event-stream gir samme sti en JSON-side for apper som poller
- Hver hendelse har en ID som bare vokser per økt. Hendelsene lagres før de sendes. Appen sender Last-Event-ID (eller ?after=) og får alt etter. Rammene er id: og data:, og typen står i JSON-en
- Strømmen lukkes etter session.closed, når personens token går ut, og når tilgangen forsvinner. Appen kobler til med nytt token og siste ID. Ukjente typer ignoreres
- Hendelsestyper i designet: message.started/delta/completed, tool.call.started/completed, session.status, run.started/finished, input.requested/resolved, artifact.created, usage, error og session.closed. Bygget nå: message.completed og session.closed. Resten kommer, også input.requested
- source sier hvem som melder: Harness (bare visning) eller Fleet. Det som teller for revisjon, kostnad og godkjenning, kommer fra Fleet
- Bygget: ber appen om en hendelses-ID som er slettet, får den 410 EventsExpired og henter økten på nytt
- Resultat (kommer): tekst, filer (artefakter) og MCP-kall, som en lagret prototype. En PR er én type. Ruter for å liste og hente artefakter er ikke bygget ennå
- Stopp-årsaker for kjøringen: Interrupted, DeadlineExceeded, BudgetExceeded, KillSwitch, SandboxRejected, HarnessError, TokenUnavailable. En kjøring prøves aldri på nytt; brukeren sender en ny melding
- Pause lukker ikke økten; den blir Idle, og nye meldinger gir 503 til Pause er av. Økten lukkes med årsak: Completed, Cancelled, Killed, KillSwitch, IdleExpired, LifetimeExpired, BudgetExceeded, ProfileRevoked, ProfileChanged. Avbryt (interruption) og avslutt (termination) finnes i fleet-control i dag
- Tekst og verktøykall fra agenten kommer når runtime tas opp igjen
- Overgang: «Hva skjer når designeren svarer, eller agenten vil skrive?»
-->

---
layout: default
clicks: 4
---

::header::
<h1 class="text-3xl font-bold">Godkjenning skjer i appen</h1>
<p class="subtitle">Agenten spør, designeren svarer i Aksel Studio <span class="chip amber align-middle ml-2">godkjenning kommer</span></p>

::default::
<div class="ga">
<BrowserWindow url="aksel-studio" class="fl-win ga-win" role="img" aria-label="Aksel Studio med chat. Agenten vil lagre prototypen og ber om godkjenning. En boks viser verktøyet lagre_prototype og hva som lagres, med knappene Avvis og Godkjenn.">
  <div class="ga-chat">
    <p class="me">Lagre prototypen som «Søknad v2».</p>
    <p class="bot">Jeg har laget prototypen. Den må lagres.</p>
    <div class="ga-box" :class="{ lit: $clicks >= 1 }">
      <b>Agenten vil lagre</b>
      <p><code>lagre_prototype</code> · «Søknad v2», 3 sider</p>
      <div class="ga-btns"><span>Avvis</span><u :class="{ press: $clicks >= 2 }">Godkjenn</u></div>
    </div>
    <p class="bot ok" v-click="4">Lagret.</p>
  </div>
</BrowserWindow>
<ol class="ga-flow">
  <li :class="{ on: $clicks >= 0 }"><b>1</b><span>Agenten kaller et verktøy som skriver. fleet-gateway stopper kallet.</span></li>
  <li :class="{ on: $clicks >= 1 }"><b>2</b><span>Forespørselen kommer i strømmen. Studio viser den i chatten.</span></li>
  <li :class="{ on: $clicks >= 2 }"><b>3</b><span>designeren trykker Godkjenn i Studio, aldri i /fleet.</span></li>
  <li :class="{ on: $clicks >= 3 }"><b>4</b><span>Studio sender svaret med designerens ferske token og hashen av det som ble vist.</span></li>
  <li :class="{ on: $clicks >= 4 }"><b>5</b><span>En ny kjøring sender nøyaktig samme kall, én gang.</span></li>
</ol>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<style>
.ga { display: grid; grid-template-columns: 1fr 1fr; gap: 1.75rem; max-width: 1060px; margin: 0 auto; align-items: center; }
.ga-win { height: 19rem !important; }
.ga-chat { display: flex; flex-direction: column; gap: 0.55rem; padding: 0.9rem 1rem; font-size: 0.85rem; }
.ga-chat p { margin: 0 !important; }
.ga-chat .me { align-self: flex-end; background: #e0ecff; border-radius: 10px; padding: 0.4rem 0.7rem; }
.ga-chat .bot { align-self: flex-start; background: #f1f5f9; border-radius: 10px; padding: 0.4rem 0.7rem; }
.ga-chat .ok { background: #ecfdf5; color: #047857; }
.ga-box { border: 2px solid #e2e8f0; border-radius: 10px; padding: 0.6rem 0.8rem; transition: border-color .4s, box-shadow .4s; }
.ga-box.lit { border-color: #f59e0b; box-shadow: 0 0 0 4px rgb(245 158 11 / 0.18); background: #fffbeb; }
.ga-box b { display: block; margin-bottom: 0.2rem; }
.ga-box code { font-size: 0.78rem; }
.ga-btns { display: flex; justify-content: flex-end; gap: 0.5rem; margin-top: 0.5rem; }
.ga-btns span, .ga-btns u { text-decoration: none; border-radius: 6px; padding: 0.2rem 0.7rem; border: 1px solid #1e40af; color: #1e40af; }
.ga-btns u { background: #1e40af; color: #fff; transition: transform .2s, box-shadow .3s; }
.ga-btns u.press { box-shadow: 0 0 0 4px rgb(30 64 175 / 0.25); transform: scale(1.06); }
.ga-flow { list-style: none; margin: 0 !important; padding: 0 !important; display: flex; flex-direction: column; gap: 0.6rem; }
.ga-flow li { display: flex; gap: 0.7rem; align-items: flex-start; opacity: 0.3; transition: opacity .4s; font-size: 0.95rem; line-height: 1.35; margin: 0 !important; }
.ga-flow li.on { opacity: 1; }
.ga-flow b { flex: none; display: inline-grid; place-items: center; width: 1.6rem; height: 1.6rem; border-radius: 50%; background: #0067c5; color: #fff; font-size: 0.85rem; }
</style>

<!--
- Mellom kjøringene kjører ingenting, og det finnes ikke noe token lagret. Økten er Idle
- Ny melding: POST messages med ferskt token gir 202 og en ny kjøring i samme økt. Mens en kjøring går (RunInProgress) eller en godkjenning venter (Conflict), gir den 409
- Skrivekall (kommer): agenten kaller lagre_prototype. fleet-gateway stopper kallet og lager en forespørsel. Kjøringen avsluttes, og økten går til InputRequired. Ingen gateway lager forespørsler ennå
- Studio viser verktøy, argumenter og hvem som spør i sitt eget grensesnitt. Argumentene hentes fra lista over inputrequests
- Kallet er POST inputrequests/{id}/decision med decision og argumentsHash
- Klikk: Designeren godkjenner. studio-api sender beslutningen med designerens eget ferske token og hashen av argumentene, så designeren godkjenner nøyaktig det som ble vist
- En ny kjøring sender det lagrede kallet, ikke modellen. Gatewayen slipper det gjennom én gang
- «På vegne av person»: personen bak økten godkjenner. «På vegne av team»: et medlem av teamet, med eget token
- Beslutnings-API-et finnes i fleet-control. At gatewayen stopper MCP-kall fra en kjøring, kommer
- Overgang: «Hvor står vi i dag, og hvordan tar vi dette videre?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Status og veikart</h1>
<p class="subtitle !opacity-100">Lukket pilot i prod siden 25. november</p>

::default::
<div class="my-auto text-center">
  <ol class="grid grid-cols-5 gap-1 list-none !m-0 !p-0" aria-label="Veikartets fem faser">
    <li class="flex flex-col items-center gap-2 !m-0 !leading-normal">
      <div class="mb-2 h-4 w-full rounded-l-full bg-green-700" aria-hidden="true"></div>
      <h3 class="!m-0 !text-base">Gateway og register</h3>
      <span class="chip green">kjører</span>
    </li>
    <li class="flex flex-col items-center gap-2 !m-0 !leading-normal">
      <div class="mb-2 h-4 w-full bg-slate-200" aria-hidden="true"><div class="h-full w-2/3 bg-amber-500"></div></div>
      <h3 class="!m-0 !text-base">fleet-control</h3>
      <span class="chip green">kjører</span>
      <span class="text-xs opacity-80">Git-deploy satt opp i dev</span>
    </li>
    <li class="flex flex-col items-center gap-2 !m-0 !leading-normal">
      <div class="mb-2 h-4 w-full bg-slate-200" aria-hidden="true"><div class="h-full w-1/3 bg-amber-500"></div></div>
      <h3 class="!m-0 !text-base">Identitet</h3>
      <span class="chip amber">neste</span>
    </li>
    <li class="flex flex-col items-center gap-2 !m-0 !leading-normal">
      <div class="mb-2 h-4 w-full bg-slate-200" aria-hidden="true"></div>
      <h3 class="!m-0 !text-base">fleet-runtime</h3>
      <span class="chip amber">senere</span>
    </li>
    <li class="flex flex-col items-center gap-2 !m-0 !leading-normal">
      <div class="mb-2 h-4 w-full rounded-r-full bg-slate-200" aria-hidden="true"></div>
      <h3 class="!m-0 !text-base">Bredere bruk</h3>
      <span class="chip red">visjon</span>
    </li>
  </ol>
  <p class="footnote tight">Pilot med agentøkter i prod starter når klarkriteriene er oppfylt. Ingen datoer.</p>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Status: fleet-gateway, fleet-control og selvbetjeningen under /fleet kjører i lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice)
- Agentøkter: kontrollplanet kjører i dev. Git-deploy er satt opp i dev. Første ende-til-ende-test gjenstår. Runtime, cluster og MCP-piloten venter til kontrollplanet og deploy er ferdige. Agentinngangen til MCP svarer McpUnavailable til hentingen av token er merget. Intern pilot skal gå i dev, prod-pilot først når klarkriteriene er oppfylt
- Kjører: MCP-servere for Dolly, kodeverk og teamkatalogen, og det offentlige registeret
- Vi krabber før vi går: først to–tre pilotteam med interne verktøy (som Aksel Studio, VS Code, Copilot CLI og OpenCode), deretter selvbetjent for alle produktteam, og på sikt hele seksjoner og hele Nav. Vi går videre først når vi har sett verdien i steget før
- Fem faser, hver med krav før neste. Fasene kan overlappe. Fargene viser status; fyllgraden er ikke en måling, og vi har ingen datoer:
  - Fase 1 (kjører): gateway og register i prod med revisjon av hvert kall; gjenstår kvote som tåler omstart og felles hendelsesrutine
    - MCP-servere <span class="chip green">kjører</span>
  - Fase 2: fleet-control med selvbetjening og godkjenning kjører; regler per kall og fleet-radar med innsyn for eiere og revisorer er neste
    - Selvbetjening <span class="chip green">kjører</span>
    - Regler per kall <span class="chip amber">neste</span>
    - Pause per kjøring venter på runtime
  - Fase 3 (neste): målbilde for identitet med Nais, to–tre pilotteam (f.eks. Aksel Studio) og første agentprofil (f.eks. studio-api mot Dolly)
    - Agentprofiler <span class="chip amber">neste</span>
  - Fase 4 (visjon): fleet-runtime på eget GKE-cluster er ikke bygget. Målet er en sandkasse per kjøring for alle produktteam.
    - GKE-cluster <span class="chip red">visjon</span>
  - Fase 5 (visjon): uavhengig sikkerhetstest, oppdatert ROS og gjennomgang med sikkerhet og internrevisjonen
- Data om Navs brukere (innbyggere og saksdata) er aldri tillatt i Fleet
- Ytre datoer vi kjenner: statsråden vil fremme KI-loven for Stortinget våren 2027, og de første reglene for høyrisiko-KI i EU gjelder fra 2. desember 2027. https://www.regjeringen.no/no/aktuelt/id3169693/
- Overgang: «Seks spørsmål må vi avklare underveis.»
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
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
Overgang: «La oss oppsummere og se hvordan teamene kan komme i gang.»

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
<div class="three my-auto">
  <div class="feature-card">
    <h3>1. Registrer en MCP-server</h3>
    <p>I <code>/fleet</code></p>
  </div>
  <div class="feature-card green">
    <h3>2. Start med bare lesing</h3>
    <p>Åpne eller interne data, eller syntetiske testdata</p>
  </div>
  <div class="feature-card blue">
    <h3>3. Spør oss på Slack</h3>
    <p><code>#ki-produktutvikling-diskusjon</code></p>
  </div>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Avslutningen i én setning: teamene eier agentene, og Fleet gjør det trygt å sette dem i produksjon
- Slik kommer teamene i gang:
  1) Registrer en MCP-server i /fleet (lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice))
  2) Start med verktøy som bare leser åpne eller interne data, eller syntetiske testdata
  3) Spør i #ki-produktutvikling-diskusjon hvis dere vil prøve ut eller trenger hjelp
- Figuren: de samme pilene som på forsiden, i formasjon på felles kurs
-->
