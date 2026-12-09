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
- Rekkefølgen i fire deler: 1) Eksempel: fire agenter, isfjellet, ett spørsmål gjennom Fleet og fem lysbilder fra utviklerens stol i Aksel Studio. 2) Hvorfor og hvordan: felles behov, formål og grenser, samspillet med Nais og Nada, fire moduler, fleet-runtime og flyten fra app til MCP-servere, med notater om registrering og første kall. 3) Tillit og praksis: revisjon, Aksel Studio før og etter Fleet, ansvar, selvbetjening i /fleet, godkjenning, tilgang og menneskelige beslutninger. 4) Veien videre: status og veikart, migrering av eldre systemer, seks spørsmål og avslutning.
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
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Svar på spørsmålet «er ikke dette bare en chat på en side?». Chatvinduet er enkelt. Det som gjør det trygt å sette i produksjon, ligger under vannlinjen
- Eksemplet er Aksel Studio, der designere lager prototyper med KI. Navnet Ola og konseptet er oppdiktet. Flyttingen til Fleet er et forslag
- Gå gjennom punktene i rekkefølge. Hvert nummer i chatten svarer til en byggekloss
- Punkt 1: fleet-gateway vet hvem brukeren er og hvilken agent som spør, og bytter til et token per verktøy
- Punkt 2: fleet-control har agentprofilen. Den sier hvilke verktøy agenten får bruke. Rettighetene er snittet av det brukeren, MCP-serveren og agenten har lov til
- Punkt 3: bygget kjører i fleet-runtime. Sandkassen er stengt for trafikk ut, og modellnøkler legges på utenfor sandkassen
- Punkt 4: å bestille i Dolly er skriving. Appen spør brukeren, og økten venter på svaret. At økten kan pause og spørre, kommer etter fase 1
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
<svg class="dg seq" viewBox="0 0 880 340" role="img" aria-label="Sekvensdiagram i fem steg. 1: Ola spør i Aksel Studio, og appen starter en økt i fleet-runtime. 2: Agenten spør teamets egen modell, og nøkkelen legges på utenfor sandkassen. 3: Agenten søker etter testpersoner i Dolly gjennom fleet-gateway, og fleet-control sjekker at agenten har lov. 4: Agenten foreslår å bestille en testperson, og Ola sier ja i appen. 5: Agenten bestiller gjennom fleet-gateway, som sjekker godkjenningen, og økten avsluttes med et artefakt. Nederst viser fleet-radar én revisjonslinje per steg.">
  <defs><marker id="ar9" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
  <rect x="15.0" y="0" width="110" height="44" rx="8" class="b"/><text x="70" y="19" class="t" text-anchor="middle">Ola i appen</text><text x="70" y="36" class="s" text-anchor="middle">Aksel Studio</text><line x1="70" y1="44" x2="70" y2="284" class="life"/><rect x="215.0" y="0" width="150" height="44" rx="8" class="p"/><text x="290" y="19" class="t" text-anchor="middle">Agent</text><text x="290" y="36" class="s" text-anchor="middle">fleet-runtime</text><line x1="290" y1="44" x2="290" y2="284" class="life"/><rect x="425.0" y="0" width="150" height="44" rx="8" class="p"/><text x="500" y="19" class="t" text-anchor="middle">fleet-gateway</text><text x="500" y="36" class="s" text-anchor="middle">sjekker verktøykall</text><line x1="500" y1="44" x2="500" y2="284" class="life"/><rect x="635.0" y="0" width="110" height="44" rx="8" class="b"/><text x="690" y="19" class="t" text-anchor="middle">Modell</text><text x="690" y="36" class="s" text-anchor="middle">teamets egen</text><line x1="690" y1="44" x2="690" y2="284" class="life"/><rect x="760.0" y="0" width="110" height="44" rx="8" class="b"/><text x="815" y="19" class="t" text-anchor="middle">Verktøy</text><text x="815" y="36" class="s" text-anchor="middle">Dolly</text><line x1="815" y1="44" x2="815" y2="284" class="life"/>
  <rect x="0" y="292" width="880" height="46" rx="8" class="n"/><text x="10" y="302" class="s rad">revisjon i fleet-radar</text>
  <g v-click><line x1="70" y1="74" x2="282" y2="74" class="a" marker-end="url(#ar9)"/><text x="190" y="68" class="s" text-anchor="middle">Start økt (økt-API)</text><rect x="47" y="59" width="18" height="18" rx="4" class="pn"/><text x="56" y="71.5" class="pnt" text-anchor="middle">1</text><rect x="282" y="64" width="16" height="200" rx="3" class="sbx"/><text x="276" y="100" class="s sbt" text-anchor="end">sandkasse for økten</text><g><g class="lg"><rect x="18" y="306" width="132" height="24" rx="5"/><text x="84" y="322" text-anchor="middle">1 · Ola · start</text></g></g></g>
  <g v-click><line x1="298" y1="112" x2="690" y2="112" class="a" marker-end="url(#ar9)"/><text x="400" y="106" class="s" text-anchor="middle">Lag skjemaet</text><rect x="307" y="87" width="18" height="18" rx="4" class="pn"/><text x="316" y="99.5" class="pnt" text-anchor="middle">2</text><text x="560" y="126" class="s gwt" text-anchor="middle">nøkkelen legges på utenfor sandkassen</text><line x1="690" y1="140" x2="300" y2="140" class="a ret" marker-end="url(#ar9)"/><g class="lg"><rect x="162" y="306" width="132" height="24" rx="5"/><text x="228" y="322" text-anchor="middle">2 · modell · ok</text></g></g>
  <g v-click><line x1="298" y1="168" x2="815" y2="168" class="a" marker-end="url(#ar9)"/><circle cx="500" cy="168" r="4.5" class="gwd"/><text x="400" y="162" class="s" text-anchor="middle">Finn testpersoner</text><rect x="307" y="143" width="18" height="18" rx="4" class="pn"/><text x="316" y="155.5" class="pnt" text-anchor="middle">3</text><g class="chk"><rect x="410" y="174" width="180" height="20" rx="10"/><text x="500" y="188" text-anchor="middle">fleet-control: agenten har lov ✓</text></g><line x1="815" y1="206" x2="300" y2="206" class="a ret" marker-end="url(#ar9)"/><text x="720" y="200" class="s" text-anchor="middle">ingen passer</text><g class="lg"><rect x="306" y="306" width="132" height="24" rx="5"/><text x="372" y="322" text-anchor="middle">3 · lesing · ok</text></g></g>
  <g v-click><line x1="282" y1="232" x2="70" y2="232" class="a ret" marker-end="url(#ar9)"/><text x="180" y="226" class="s" text-anchor="middle">Bestille testperson?</text><rect x="77" y="207" width="18" height="18" rx="4" class="pn"/><text x="86" y="219.5" class="pnt" text-anchor="middle">4</text><g class="chk"><rect x="20" y="240" width="200" height="20" rx="10"/><text x="120" y="254" text-anchor="middle">Ola sier ja i appen ✓</text></g><g class="lg"><rect x="450" y="306" width="132" height="24" rx="5"/><text x="516" y="322" text-anchor="middle">4 · godkjent</text></g></g>
  <g v-click><line x1="298" y1="258" x2="815" y2="258" class="a" marker-end="url(#ar9)"/><circle cx="500" cy="258" r="4.5" class="gwd"/><text x="580" y="252" class="s" text-anchor="middle">Bestill testperson</text><rect x="307" y="233" width="18" height="18" rx="4" class="pn"/><text x="316" y="245.5" class="pnt" text-anchor="middle">5</text><text x="290" y="280" class="s" text-anchor="middle">økten avsluttes, resultat som artefakt</text><g class="chk"><rect x="420" y="264" width="160" height="20" rx="10"/><text x="500" y="278" text-anchor="middle">fleet-gateway: godkjent ✓</text></g><g class="lg"><rect x="594" y="306" width="132" height="24" rx="5"/><text x="660" y="322" text-anchor="middle">5 · skriving · ok</text></g></g>
</svg>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Samme eksempel som forrige lysbilde. Klikk gjennom stegene
- 1: Aksel Studio starter en agentøkt gjennom økt-API-et i fleet-control og får en økt-ID. Økten kjører i en egen sandkasse i fleet-runtime
- 2: Agenten spør teamets egen modell. Forslaget er å starte med Vertex AI i teamets eget GCP-prosjekt. Modelltilgangen legges på utenfor sandkassen, så agenten ser aldri nøkkelen hvis modellen krever en
- 3: Agenten søker i Dolly gjennom fleet-gateway. fleet-control sier hva agentprofilen har lov til. Dolly lager bare syntetiske testpersoner
- 4: Å bestille er skriving. Appen spør Ola, og økten venter. At økten kan pause og spørre via appen, er utenfor fase 1
- Ja/Nei i appen bekrefter bare ett enkelt verktøykall. Viktigere godkjenninger, som et etterlevelsesvar eller en PR, tas i løsningen med brukerens egen innlogging (se «Agenten foreslår, mennesket bestemmer»)
- 5: Bestillingen går gjennom fleet-gateway, som sjekker godkjenningen. Økten avsluttes, og resultatet kommer som et artefakt
- Nederst: fleet-radar viser én revisjonslinje per steg, med bruker, agent, verktøy, utfall og trace-ID
- Teamet har skrevet appen, chatten og agenten. Resten er Fleet
- Overgang: «Hvordan ser dette ut for utviklerne i Aksel Studio?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Utviklerens stol: oppsett i Git</h1>
<p class="subtitle">Aksel Studio legger tre filer i repoet <span class="chip green align-middle ml-2">bygget, i dev</span></p>

::default::
<div class="dev-grid">
<div>

```yaml
# .nais/fleet/studio-designer.yaml
apiVersion: fleet.nav.no/v1alpha1
kind: AgentProfile
metadata: {name: studio-designer, namespace: aksel}
spec:
  principal: Delegated   # På vegne av person
  grants:
    - serverRef: {group: fleet.nav.no, kind: MCPServer,
                  namespace: aksel, name: aksel-mcp}
      allowedTools: [hent_komponent, sok_ikoner]
      maxRisk: Read   # skriving kommer
  quota: {maxInFlight: 4, requestsPerMinute: 30}
```

</div>
<div>

```yaml
# .nais/fleet/studio-api.yaml  (App-tilgang)
apiVersion: fleet.nav.no/v1alpha1
kind: WorkloadBinding
metadata: {name: studio-api, namespace: aksel}
spec:
  profileRef: {name: studio-designer}
  workloads:
    - {cluster: dev-gcp, namespace: aksel, app: studio-api}
```

```yaml
# .github/workflows/fleet.yaml
jobs:
  fleet:
    uses: navikt/copilot/.github/workflows/fleet-deploy.yaml@v1
    with: {cluster: dev-gcp}
    permissions: {id-token: write, contents: read}
```

</div>
</div>
<p class="footnote tight">PR: prøvekjøring, svaret vises i sjekken. Main: publisering. Ny app og andre teams MCP-servere krever godkjenning.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<style>
.dev-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; max-width: 1100px; margin: 0 auto; }
.dev-grid :deep(pre), .dev-grid pre { font-size: 0.62rem !important; line-height: 1.35 !important; margin: 0 0 0.5rem 0 !important; }
</style>

<!--
- Nå går vi fra brukeren til utvikleren i Aksel Studio. Navnene (aksel, studio-api, aksel-mcp og verktøyene) er oppdiktet
- En profil «På vegne av person» kan i dag bare få maxRisk: Read. Skriveverktøy som lagre_prototype kommer
- Agentprofilen sier hva agenten får gjøre: «På vegne av person» (Delegated), hvilke MCP-servere og verktøy, høyeste risiko og kvote. Agenten kan aldri mer enn personen
- App-tilgang knytter appen studio-api i Nais til profilen. fleet-control slår opp klient-ID-en selv; teamet skriver den ikke
- Workflowen er én jobb med cluster: dev-gcp. Prod er stengt til vi åpner det
- En i teamet publiserer endringene alene, som i Nais. En ny app krever team copilot, og et annet teams MCP-server krever samtykke fra det teamet. Ingen godkjenner sin egen endring
- Modell og budsjett per profil står ikke i profilen ennå. Budsjettet for en økt settes av Fleet
- Overgang: «Når profilen er publisert, kan appen starte en agentøkt.»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Start en agentøkt</h1>
<p class="subtitle">Personens token, OBO til fleet-control, så én POST <span class="chip green align-middle ml-2">API bygget</span> <span class="chip amber align-middle">kjøring kommer</span></p>

::default::
<div class="dev-grid">
<div>

```http
POST /apis/fleet.nav.no/v1alpha1/namespaces/aksel/agentsessions
Authorization: Bearer <OBO-token for Ola, aud fleet-control>
Content-Type: application/json

{"apiVersion": "fleet.nav.no/v1alpha1",
 "kind": "AgentSession",
 "metadata": {"name": "designokt-7"},
 "spec": {
   "agentProfile": {"kind": "AgentProfile",
                    "name": "studio-designer"},
   "title": "Skjema for søknad",
   "message": {"text": "Lag en prototype av skjemaet"}}}
```

</div>
<div>

```http
HTTP/1.1 201 Created

{"kind": "AgentSession",
 "metadata": {"name": "designokt-7", "uid": "…"},
 "status": {
   "conditions": [{"type": "Running",
                   "status": "True"}],
   "currentRun": "…",
   "runs": 1,
   "lastEventID": "1",
   "createdBy": {"kind": "User", …},
   "orderer": {"kind": "Application", …},
   "traceID": "…"}}
```

</div>
</div>
<p class="footnote tight">Appen henter et ferskt token for personen ved hver handling. Fleet lagrer ingen refresh-token.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<style>
.dev-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; max-width: 1100px; margin: 0 auto; }
.dev-grid :deep(pre), .dev-grid pre { font-size: 0.62rem !important; line-height: 1.35 !important; margin: 0 !important; }
</style>

<!--
- 1: Ola er logget inn i Aksel Studio. studio-api bytter Olas token (OBO) til et token for fleet-control
- 2: studio-api sender POST med profilen og første melding. Idempotency-Key på denne ruten kommer
- 3: fleet-control sjekker App-tilgangen og at profilen er publisert. Så bytter fleet-control tokenet videre til fleet-gateway og lagrer det kryptert på kjøringen. Tokenet lever aldri lenger enn kjøringen
- Svaret er økten med status Running (en kjøring er i kø eller går). Navnet er unikt i namespacet; et navn som finnes, gir 409
- Vedlegg i meldingen støttes ikke ennå
- API-et for økter finnes i fleet-control. Selve kjøringen i fleet-runtime kommer: runtime er satt på pause
- Overgang: «Appen åpner så strømmen.»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Strømmen tilbake til chatten</h1>
<p class="subtitle">SSE med Last-Event-ID. Appen kobler til igjen uten å miste noe <span class="chip green align-middle ml-2">strøm bygget</span> <span class="chip amber align-middle">de fleste typer kommer</span></p>

::default::
<div class="dev-grid">
<div>

```http
GET …/agentsessions/designokt-7/events
Accept: text/event-stream
Last-Event-ID: 41

id: 42
data: {"type":"message.delta","source":"Harness",…}

id: 43
data: {"type":"tool.call.started","source":"Fleet",
       "data":{"tool":"hent_komponent",…}}

id: 44
data: {"type":"input.requested",
       "data":{"tool":"lagre_prototype",
               "argumentsHash":"9f2c…"}}
```

</div>
<div class="ev">
  <p><code>message.started</code> · <code>delta</code> · <code>completed</code><br>tekst til chatten</p>
  <p><code>tool.call.started</code> · <code>completed</code><br>verktøykall, fasit fra gatewayen</p>
  <p><code>session.status</code> · <code>run.started</code> · <code>run.finished</code><br>Running (går), InputRequired (venter på svar), Idle (i ro)</p>
  <p><code>input.requested</code> · <code>input.resolved</code><br>godkjenning av skrivekall</p>
  <p><code>artifact.created</code> · <code>usage</code> · <code>error</code> · <code>session.closed</code></p>
  <p class="ev-note">Bygget nå: <code>message.completed</code> og <code>session.closed</code>. Resten kommer.</p>
</div>
</div>
<p class="footnote tight">Ukjente typer ignoreres. Strømmen lukkes når tokenet går ut; appen kobler til med nytt token og siste ID.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<style>
.dev-grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 1.25rem; max-width: 1100px; margin: 0 auto; }
.dev-grid :deep(pre), .dev-grid pre { font-size: 0.62rem !important; line-height: 1.35 !important; margin: 0 !important; }
.ev p { font-size: 0.8rem; margin: 0 0 0.55rem 0; line-height: 1.35; }
.ev code { font-size: 0.72rem; }
.ev-note { color: #b45309; }
</style>

<!--
- Uten Accept: text/event-stream gir samme sti en JSON-side for apper som poller
- Hver hendelse har en ID som bare vokser per økt. Hendelsene lagres før de sendes. Appen sender Last-Event-ID (eller ?after=) og får alt etter
- Livstegn hvert 15. sekund. Strømmen lukkes etter session.closed, når personens token går ut, og når tilgangen forsvinner
- source sier hvem som melder: Harness (bare visning) eller Fleet. Det som teller for revisjon, kostnad og godkjenning, kommer fra Fleet
- Formatet er vårt eget, med en fast oversetting til AG-UI i klienten
- Designet sier 410 EventsExpired når appen ber om en ID som er slettet. Det er ikke bygget ennå
- Strømmen og lagringen finnes i fleet-control. Tekst og verktøykall fra agenten kommer når runtime tas opp igjen
- Overgang: «Hva skjer når Ola svarer, eller agenten vil skrive?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Ny melding og godkjenning i appen</h1>
<p class="subtitle">Hver brukerhandling starter en ny kjøring i samme agentøkt <span class="chip amber align-middle ml-2">godkjenning kommer</span></p>

::default::
<div class="dev-grid">
<div>
<svg class="dg sq" viewBox="0 0 470 300" role="img" aria-label="Sekvens: Ola godkjenner i Aksel Studio. Agenten vil kalle lagre_prototype (kommer). fleet-gateway stopper kallet og lager en forespørsel. Studio viser den, Ola godkjenner, studio-api sender beslutningen med Olas ferske token, og en ny kjøring sender kallet til aksel-mcp.">
  <g class="lbl"><text x="40" y="16">Ola</text><text x="135" y="16">studio-api</text><text x="250" y="16">fleet-control</text><text x="345" y="16">gateway</text><text x="430" y="16">aksel-mcp</text></g>
  <g class="life"><line x1="40" y1="24" x2="40" y2="295"/><line x1="135" y1="24" x2="135" y2="295"/><line x1="250" y1="24" x2="250" y2="295"/><line x1="345" y1="24" x2="345" y2="295"/><line x1="430" y1="24" x2="430" y2="295"/></g>
  <g class="m">
    <line x1="345" y1="48" x2="430" y2="48" class="x"/><text x="388" y="42">skrivekall</text>
    <line x1="345" y1="70" x2="250" y2="70"/><text x="297" y="64">stopper kallet</text>
    <line x1="250" y1="98" x2="135" y2="98"/><text x="192" y="92">input.requested</text>
    <line x1="135" y1="126" x2="40" y2="126"/><text x="88" y="120">viser i Studio</text>
    <line x1="40" y1="156" x2="135" y2="156"/><text x="88" y="150">Godkjenn</text>
    <line x1="135" y1="186" x2="250" y2="186"/><text x="192" y="180">beslutning, ferskt token</text>
    <line x1="250" y1="216" x2="345" y2="216"/><text x="297" y="210">ny kjøring</text>
    <line x1="345" y1="246" x2="430" y2="246"/><text x="388" y="240">sendes én gang</text>
    <line x1="250" y1="276" x2="135" y2="276"/><text x="192" y="270">input.resolved</text>
  </g>
</svg>
</div>
<div>

```http
POST …/designokt-7/messages
{"text": "Gjør overskriften større"}

→ 202 Accepted  {"kind": "AgentRun", …}
→ 409  mens en kjøring går eller en godkjenning venter
```

```http
POST …/designokt-7/inputrequests/{id}/decision
Authorization: Bearer <ferskt OBO-token for Ola>
{"decision": "Approve",
 "argumentsHash": "9f2c…"}
```

</div>
</div>
<p class="footnote tight">Ola godkjenner i Aksel Studio. Sluttbrukeren går aldri til /fleet.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<style>
.dev-grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 1.25rem; max-width: 1100px; margin: 0 auto; align-items: start; }
.dev-grid :deep(pre), .dev-grid pre { font-size: 0.62rem !important; line-height: 1.35 !important; margin: 0 0 0.6rem 0 !important; }
.sq { width: 100%; height: auto; font-family: Inter, sans-serif; }
.sq .lbl text { font-size: 13px; font-weight: 600; text-anchor: middle; fill: var(--nais-heading, #0f172a); }
.sq .life line { stroke: #cbd5e1; stroke-dasharray: 3 3; }
.sq .m line { stroke: #0067c5; stroke-width: 1.4; }
.sq .m line.x { stroke: #c30000; stroke-dasharray: 4 3; }
.sq .m text { font-size: 11.5px; text-anchor: middle; fill: #334155; }
</style>

<!--
- Mellom kjøringene kjører ingenting, og det finnes ikke noe token lagret. Økten er Idle
- Ny melding: POST messages med ferskt token gir 202 og en ny kjøring. Mens en kjøring går (RunInProgress) eller en godkjenning venter (Conflict), gir den 409
- Skrivekall (kommer): agenten kaller lagre_prototype. fleet-gateway stopper kallet og lager en forespørsel. Kjøringen avsluttes, og økten går til InputRequired. Ingen gateway lager forespørsler ennå
- Studio viser verktøy, argumenter og hvem som spør i sitt eget grensesnitt. Hele argumentene hentes fra inputrequests
- Ola godkjenner. studio-api sender beslutningen med Olas eget ferske token og hashen av argumentene, så Ola godkjenner nøyaktig det som ble vist
- En ny kjøring sender det lagrede kallet, ikke modellen. Gatewayen slipper det gjennom én gang
- «På vegne av person»: personen bak økten godkjenner. «På vegne av team»: et medlem av teamet, med eget token
- Beslutnings-API-et finnes i fleet-control. At gatewayen stopper MCP-kall fra en kjøring, kommer
- Overgang: «Og hva får appen ut til slutt?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Resultat og stopp</h1>
<p class="subtitle">Appen viser hva agenten laget, og hvorfor den stoppet <span class="chip amber align-middle ml-2">kommer</span></p>

::default::
<div class="dev-grid">
<div>

```http
id: 57
data: {"type":"artifact.created",
       "data":{"name":"prototype",
               "sha256":"…", …}}

id: 58
data: {"type":"run.finished",
       "data":{"outcome":"Failed",
               "reason":"BudgetExceeded"}}

id: 59
data: {"type":"session.closed",
       "data":{"reason":"Cancelled"}}
```

</div>
<div class="ev">
  <p><b>Resultat:</b> tekst, filer (artefakter) og MCP-kall, som en lagret prototype. En PR er én type.</p>
  <p><b>Pause:</b> kjøringen stopper, og økten blir Idle. Vis «Satt på pause» og prøv igjen senere.</p>
  <p><b>Budsjett eller frist:</b> kjøringen stopper med årsak. Vis årsaken og la brukeren sende en ny melding.</p>
  <p><b>Avsluttet:</b> økten er lukket for godt. Vis årsaken og tilby en ny økt.</p>
</div>
</div>
<p class="footnote tight">Appen leser årsaken fra hendelsen, ikke fra teksten agenten skriver.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<style>
.dev-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; max-width: 1100px; margin: 0 auto; }
.dev-grid :deep(pre), .dev-grid pre { font-size: 0.62rem !important; line-height: 1.35 !important; margin: 0 !important; }
.ev p { font-size: 0.82rem; margin: 0 0 0.7rem 0; line-height: 1.4; }
</style>

<!--
- Artefakter og innhold i hendelsene kommer når runtime tas opp igjen. Hendelsestypene er designet
- Artefakter valideres før artifact.created sendes. Designet har ruter for å liste og hente dem; de er ikke bygget ennå
- Stopp-årsaker for kjøringen: Interrupted, DeadlineExceeded, BudgetExceeded, KillSwitch, SandboxRejected, HarnessError, TokenUnavailable. En kjøring prøves aldri på nytt; brukeren sender en ny melding
- Pause lukker ikke økten. Nye meldinger gir 503 til Pause er av
- Økten lukkes med årsak: Completed, Cancelled, Killed, KillSwitch, IdleExpired, LifetimeExpired, BudgetExceeded, ProfileRevoked, ProfileChanged
- Avbryt (interruption) og avslutt (termination) finnes i fleet-control i dag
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
<p class="subtitle">Fyller laget mellom appene og modellene. Erstatter verken Nais eller Nada <span class="chip green align-middle ml-2">Gjeldende retning</span></p>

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
<svg class="dg" viewBox="0 0 880 330" role="img" aria-label="Skisse av samspillet mellom Nais, nav-fleet og Nada. Fleet bruker Nais der det passer og kan hente data og kontekst fra Nada med tilgangsstyring. Nais og Nada kan også bruke Fleet. Over står Nais-apper og utviklerverktøy som bygger på Fleet. Under står teamets egen modelltilgang, med Vertex AI i teamets eget GCP-prosjekt som forslag, og fleet-runtime på eget GKE-cluster utenfor Nais. Selvbetjeningen og MCP-katalogen ligger på ki-utvikling.nav.no.">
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
<svg class="dg mod" viewBox="0 0 880 352" role="img" aria-label="Øverst Nais-apper som starter agentøkter, og utviklerverktøy som kaller verktøy. I midten nav-fleet med fire moduler: fleet-control med regler og økt-API, fleet-runtime med sandkasser på eget GKE-cluster, fleet-gateway som håndhever hvert verktøykall, og under dem fleet-radar med innsyn og revisjon. Appene starter økter i fleet-control, som sender dem til fleet-runtime. Agentene kaller verktøy gjennom fleet-gateway. Nederst registeret som er en offentlig lesekopi av fleet-control, teamets egen modell, og MCP-servere som teamene eier.">
  <defs><marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
  <g class="a-rise" style="--d: 0.1s; --dy: -12px">
    <rect x="0" y="2" width="300" height="48" rx="8" class="b"/>
    <text x="150" y="22" class="t" text-anchor="middle">Nais-apper</text>
    <text x="150" y="40" class="s" text-anchor="middle">starter agentøkter, f.eks. Aksel Studio</text>
  </g>
  <g class="a-rise" style="--d: 0.2s; --dy: -12px">
    <rect x="580" y="2" width="300" height="48" rx="8" class="b"/>
    <text x="730" y="22" class="t" text-anchor="middle">Utviklerverktøy</text>
    <text x="730" y="40" class="s" text-anchor="middle">VS Code, Copilot CLI og OpenCode</text>
  </g>
  <g class="a-fade" style="--d: 0.4s"><line x1="150" y1="50" x2="150" y2="105" class="a" marker-end="url(#ar2)"/>
  <text x="160" y="80" class="s">økt-API</text></g>
  <g class="a-fade" style="--d: 0.7s"><line x1="730" y1="50" x2="730" y2="105" class="a" marker-end="url(#ar2)"/>
  <text x="740" y="80" class="s">verktøykall</text></g>
  <rect x="0" y="64" width="880" height="214" rx="10" class="p" style="fill-opacity: .55"/>
  <text x="440" y="86" class="h" text-anchor="middle">nav-fleet</text>
  <g class="a-rise" style="--d: 0.4s">
    <rect x="16" y="110" width="262" height="124" rx="8" class="b"/>
    <text x="147" y="134" class="t" text-anchor="middle">fleet-control</text>
    <text x="147" y="156" class="s" text-anchor="middle">servere, ruter, verktøy, agentprofiler</text>
    <text x="147" y="176" class="s" text-anchor="middle">økt-API: start økt, hent resultat</text>
    <text x="147" y="196" class="s" text-anchor="middle">godkjenning og budsjett</text>
  </g>
  <g class="a-rise" style="--d: 0.55s">
    <rect x="309" y="110" width="262" height="124" rx="8" class="b"/>
    <text x="440" y="134" class="t" text-anchor="middle">fleet-runtime</text>
    <text x="440" y="156" class="s" text-anchor="middle">sandkasse per kjøring, egen GKE</text>
    <text x="440" y="176" class="s" text-anchor="middle">stengt for trafikk ut</text>
    <text x="440" y="196" class="s" text-anchor="middle">nøkler legges på utenfor</text>
  </g>
  <g class="a-rise" style="--d: 0.7s">
    <rect x="602" y="110" width="262" height="124" rx="8" class="b"/>
    <text x="733" y="134" class="t" text-anchor="middle">fleet-gateway</text>
    <text x="733" y="156" class="s" text-anchor="middle">inngangen for alle verktøykall</text>
    <text x="733" y="176" class="s" text-anchor="middle">alle ruter fra fleet-control</text>
    <text x="733" y="196" class="s" text-anchor="middle">verktøyliste, kvote og Pause</text>
  </g>
  <g class="a-fade" style="--d: 0.55s"><line x1="278" y1="170" x2="304" y2="170" class="a" marker-end="url(#ar2)"/></g>
  <g class="a-fade" style="--d: 0.7s"><line x1="571" y1="170" x2="597" y2="170" class="a" marker-end="url(#ar2)"/></g>
  <g class="a-rise" style="--d: 0.85s">
    <rect x="16" y="242" width="848" height="28" rx="8" class="b"/>
    <text x="32" y="261" class="t" style="font-size: 13.5px">fleet-radar</text>
    <text x="126" y="261" class="s">innsyn og revisjon: hver økt, hvert kall og hver endring, for teamet, eierne og revisorene</text>
  </g>
  <g class="a-fade" style="--d: 0.4s"><line x1="147" y1="278" x2="147" y2="295" class="a" marker-end="url(#ar2)"/></g>
  <g class="a-fade" style="--d: 0.55s"><line x1="440" y1="278" x2="440" y2="295" class="a" marker-end="url(#ar2)"/></g>
  <g class="a-fade" style="--d: 0.7s"><line x1="733" y1="278" x2="733" y2="295" class="a" marker-end="url(#ar2)"/></g>
  <rect x="0" y="300" width="290" height="50" rx="8" class="n"/>
  <text x="145" y="321" class="t" text-anchor="middle">Registeret</text>
  <text x="145" y="339" class="s" text-anchor="middle">offentlig lesekopi av fleet-control</text>
  <rect x="300" y="300" width="280" height="50" rx="8" class="q"/>
  <text x="440" y="321" class="t" text-anchor="middle">Teamets egen modell</text>
  <text x="440" y="339" class="s" text-anchor="middle">Forslag: Vertex AI</text>
  <rect x="590" y="300" width="290" height="50" rx="8" class="n"/>
  <text x="735" y="321" class="t" text-anchor="middle">MCP-servere</text>
  <text x="735" y="339" class="s" text-anchor="middle">teamene eier verktøy, data og risiko</text>
</svg>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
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
<p class="subtitle">Agentkode holdes unna Navs apper <span class="chip green align-middle ml-2">Besluttet: eget cluster</span></p>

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
  <p><b>Agent Substrate (forslag)</b> med en egen grense per kjøring. Ingen trafikk ut, nøkler utenfor sandkassen.</p>
  <p><b>Runtime tar alltid kontakt:</b> med fleet-control, og med MCP-servere gjennom fleet-gateway-runtime. Team copilot drifter clusteret.</p>
  <p><b>Harness bak én kontrakt:</b> OpenAI Agents SDK for agentøkter, OpenCode for kode. Ett felles sandkasseimage, maler senere.</p>
</div>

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
- Status: runtime er på pause. Runtime, cluster og MCP-piloten venter til kontrollplanet og deploy er ferdige. Valg av sandkasseløsning venter på utprøvingen, så sier produkteieren ja eller nei
- Harness: OpenAI Agents SDK for agentøkter fra apper, OpenCode for kodearbeid, to adaptere bak samme kontrakt. Forhåndsvalg nå; teamets egen harness senere, når den består konformitetstestene. Reglene ligger utenfor harnessen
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
<p class="footnote tight">Klienter i dag: VS Code, Copilot CLI og OpenCode</p>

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
    <span>I dag: Hvert verktøykall logges</span>
    <span>Neste: Fullt innsyn per økt i fleet-radar</span>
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
<svg class="dg fleet-overview" viewBox="0 0 880 332" role="img" aria-label="I dag går nettleseren via studio-api, som håndterer verktøy, forslag, kvote og tokenlagring, til studio-ki og videre til modellen. Med Fleet beholder studio-api forslagsflyten og tilbyr verktøyene som MCP-server. Studio-api starter økten via fleet-control, og fleet-runtime kjører den i en egen sandkasse. Økten bruker teamets modell og kaller MCP-serveren via fleet-gateway. Gatewayen sjekker reglene, logger kallet og bruker innloggingen til brukeren.">
  <defs><marker id="ar-studio-fleet" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#64748b"/></marker></defs>
  <rect x="1" y="1" width="418" height="330" rx="10" class="n"/>
  <rect x="461" y="1" width="418" height="330" rx="10" class="fleet-bg"/>
  <g text-anchor="middle">
    <text x="210" y="24" class="h">I dag</text>
    <rect x="83" y="38" width="254" height="26" rx="8" class="b"/>
    <text x="210" y="56" class="t">nettleser</text>
    <rect x="83" y="77" width="254" height="50" rx="8" class="b"/>
    <text x="210" y="98" class="t">studio-api</text>
    <text x="210" y="116" class="s">verktøy, forslag, kvote og tokenlagring</text>
    <rect x="83" y="166" width="254" height="39" rx="8" class="b"/>
    <text x="210" y="191" class="t">studio-ki</text>
    <rect x="83" y="244" width="254" height="39" rx="8" class="b"/>
    <text x="210" y="269" class="t">modell</text>
  </g>
  <g class="fleet-stack" text-anchor="middle">
    <text x="670" y="24" class="fleet-name">Med Fleet</text>
    <rect x="481" y="38" width="235" height="26" rx="8" class="fleet-module"/>
    <text x="599" y="56" class="fleet-name">nettleser</text>
    <rect x="481" y="77" width="235" height="50" rx="8" class="fleet-module"/>
    <text x="599" y="92" class="fleet-name">studio-api</text>
    <text x="599" y="107">forslagsflyten,</text>
    <text x="599" y="121">verktøyene som MCP-server</text>
    <rect x="481" y="140" width="235" height="26" rx="8" class="fleet-module"/>
    <text x="599" y="158" class="fleet-name">fleet-control</text>
    <rect x="481" y="179" width="235" height="38" rx="8" class="fleet-module"/>
    <text x="599" y="195" class="fleet-name">fleet-runtime</text>
    <text x="599" y="210">sandkasse per kjøring</text>
    <rect x="739" y="181" width="120" height="34" rx="8" class="fleet-module"/>
    <text x="799" y="202">teamets modell</text>
    <rect x="481" y="230" width="235" height="50" rx="8" class="fleet-module"/>
    <text x="599" y="245" class="fleet-name">fleet-gateway</text>
    <text x="599" y="260">regler, logging,</text>
    <text x="599" y="274">brukerens innlogging</text>
    <rect x="481" y="293" width="235" height="26" rx="8" class="fleet-module"/>
    <text x="599" y="311" class="fleet-name">MCP-server</text>
  </g>
  <g class="a" marker-end="url(#ar-studio-fleet)">
    <path d="M210 64V77"/>
    <path d="M210 127V166"/>
    <path d="M210 205V244"/>
    <path d="M599 64V77"/>
    <path d="M599 127V140"/>
    <path d="M599 166V179"/>
    <path d="M716 198H739"/>
    <path d="M599 217V230"/>
    <path d="M599 280V293"/>
  </g>
</svg>
<div class="grid grid-cols-3 gap-4 mt-2 text-center text-sm">
  <span>Studio slipper egen kjøretid, tokenlagring og kvote</span>
  <span>Forslag som brukeren godtar, som før</span>
  <span>Samme byggeklosser for neste team</span>
</div>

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
---

::header::
<h1 class="text-3xl font-bold">Teamet ser sine MCP-servere først</h1>
<p class="subtitle">Selvbetjening under /fleet. Lukket pilot i prod siden 25. november</p>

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
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Besluttet: selvbetjeningen ligger i my-copilot under /fleet. Du velger team først, som i Nais Console, og siden husker teamet til neste gang
- Sidene kjører i lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice). Teamene og dataene på sliden er oppdiktet
- Oversikten viser hva som venter på teamet: agentprofiler som vil bruke en MCP-server, med «Gi tilgang»
- Besluttet: alle publiserte MCP-servere står i en katalog for alle som er logget inn, med søk og filter på datakategori. Andre team ber eierteamet om tilgang
- Registrering skjer i seks steg: navn, app fra teamets Nais-apper, adresse, verktøy, datakategori, se over og send inn
- Datakategorier: Åpne data og Interne data. Fortrolige data er planlagt og krever ROS. Piloten bruker syntetiske data
- Ikke bygget ennå: verktøyene hentes ikke automatisk, og bruksstatistikk blir en lenke til Grafana
- Overgang: «Hva skjer når noen endrer en MCP-server?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Mer tilgang krever godkjenning fra team copilot</h1>
<p class="subtitle">Lukket pilot i prod siden 25. november. Alt logges</p>

::default::
<BrowserWindow url="ki-utvikling.nav.no/fleet/mcp-servere/team-eksempel/kodeverk" class="fl-win fl-short" role="img" aria-label="Siden for MCP-serveren kodeverk i lukket pilot i prod. Versjon 4 legger til et verktøy og venter på godkjenning fra team copilot. Til høyre ligger kodebiten fra nais.yaml som slipper inn fleet-gateway. Nederst kan teamet fjerne tilgangen til MCP-serveren, og en boks forklarer hva teamet gjør hvis MCP-serveren har et problem.">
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
      <p class="fl-meta"><code>/mcp/team-eksempel/kodeverk</code> · team-eksempel · <i class="fl-dc">Åpne data</i></p>
      <div class="fl-two">
        <div class="fl-card w">
          <b>Versjon 4 venter på godkjenning</b>
          <p>Versjon 4 legger til et nytt verktøy. Det gir mer tilgang, så team copilot må godkjenne den før den gjelder.</p>
          <div class="fl-btns"><span class="off">Venter på team copilot</span></div>
          <p class="fl-why">Versjoner som ikke gir mer tilgang, publiseres med en gang.</p>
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
      <div class="fl-stop"><b>Har MCP-serveren et problem?</b><span>Fjern tilgang, så kan ingen bruke den. Er feilen i appen, ruller dere den tilbake i Nais. Haster det for alle, bruker plattformteamet Pause.</span><u class="red">Fjern tilgang</u></div>
    </main>
  </div>
</BrowserWindow>
<p class="fl-api [text-wrap:balance]">Som i Nais: en i teamet lager Repo-tilgang, App-tilgang og endrer agentprofiler alene. Team copilot godkjenner nye MCP-servere og utvidelser, ny app og «På vegne av team». Ingen godkjenner sin egen endring.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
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
    <ul>
      <li>Eierteamets medlemmer</li>
      <li>Bare fleet-gateway</li>
      <li>Brukerrettigheter</li>
      <li>Godkjenning: team copilot</li>
    </ul>
  </section>
  <section class="feature-card amber" aria-label="Planlagte tilgangssperrer">
    <h3>Planlagt</h3>
    <ul>
      <li>Agentprofiler: på vegne av person eller team</li>
      <li>Egen agentidentitet</li>
      <li>Gatewayen sjekker agentprofilen</li>
      <li>Verktøykall går bare gjennom gatewayen</li>
      <li>Pause for agentøkter</li>
    </ul>
  </section>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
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
<span class="chip amber">eksempel</span>

::default::
<div class="mx-auto my-auto w-full max-w-2xl">
  <BrowserWindow url="etterlevelse (skisse)" class="fl-win !h-52" role="img" aria-label="Skisse av Støtte til etterlevelse. En innlogget bruker ser agentens utkast om sletting av personopplysninger, med kildene nais.yaml, slettejobb.kt og Behandlingskatalogen. Brukeren kan velge Rediger eller Godkjenn.">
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
  <p class="footnote tight">Beslutningen går fra brukeren rett til systemet, utenom agenten.</p>
  <div class="mt-3 flex justify-center gap-8 text-sm">
    <span>MCP: lesing og forslag</span>
    <span>Skrivekall: godkjent i appen</span>
  </div>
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
      <span class="chip slate">på pause</span>
      <span class="text-xs opacity-80">f.eks. migrering av eldre systemer</span>
    </li>
    <li class="flex flex-col items-center gap-2 !m-0 !leading-normal">
      <div class="mb-2 h-4 w-full rounded-r-full bg-slate-200" aria-hidden="true"></div>
      <h3 class="!m-0 !text-base">Bredere bruk</h3>
      <span class="chip slate">visjon</span>
    </li>
  </ol>
  <p class="footnote tight">Pilot med agentøkter i prod starter når klarkriteriene er oppfylt. Ingen datoer.</p>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Status: fleet-gateway, fleet-control og selvbetjeningen under /fleet kjører i lukket pilot i prod siden 25. november (/fleet krever Nav-innlogging, fleet-gateway krever naisdevice)
- Agentøkter: kontrollplanet kjører i dev. Git-deploy er satt opp i dev. Første ende-til-ende-test gjenstår. Runtime er på pause. Runtime, cluster og MCP-piloten venter til kontrollplanet og deploy er ferdige. Agentinngangen til MCP svarer McpUnavailable til hentingen av token er merget. Intern pilot skal gå i dev, prod-pilot først når klarkriteriene er oppfylt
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
  - Fase 4 (visjon): fleet-runtime på eget GKE-cluster er ikke bygget. Målet er en sandkasse per kjøring for alle produktteam. Migrering av eldre systemer er et eksempel under fase 4, ikke en egen fase
    - GKE-cluster <span class="chip slate">visjon</span>
  - Fase 5 (visjon): uavhengig sikkerhetstest, oppdatert ROS og gjennomgang med sikkerhet og internrevisjonen
- Data om Navs brukere (innbyggere og saksdata) er aldri tillatt i Fleet
- Ytre datoer vi kjenner: statsråden vil fremme KI-loven for Stortinget våren 2027, og de første reglene for høyrisiko-KI i EU gjelder fra 2. desember 2027. https://www.regjeringen.no/no/aktuelt/id3169693/
- Overgang: «Hvorfor er det så krevende å modernisere eldre systemer i Nav?»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Modernisering av eldre systemer</h1>
<p class="subtitle">Tungt, tregt og risikabelt i dag</p>

::default::
<div class="two">
  <div class="feature-card">
    <h3>I dag</h3>
    <ul>
      <li>Kunnskapen sitter hos få</li>
      <li>Mye manuelt arbeid i mange repoer</li>
      <li>Feil er dyre og vanskelige å oppdage</li>
    </ul>
  </div>
  <div class="feature-card purple">
    <h3>Med agenter i Fleet</h3>
    <ul>
      <li>Agenten leser kode og kontrakter (ingen data)</li>
      <li>Skriver PR-er teamet godkjenner</li>
      <li>Tester likhet før bytte</li>
    </ul>
  </div>
</div>
<p class="footnote">Teamet bestemmer. Fleet gir rammene: identitet, regler og sporing.</p>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- I Nav kan gamle regler ligge spredt i kode og kontrakter. Det gjør det krevende å vite hva som må virke som før.
- Dette er en visjon for Fleet. Ingen team gjør dette i dag.
- Agenten kan gjøre forarbeidet uten tilgang til data. Teamet godkjenner PR-ene og vurderer testresultatene før byttet.
- Overgang: «Slik kan det se ut, steg for steg.»
-->

---
layout: default
---

::header::
<h1 class="text-3xl font-bold">Slik kan en migrering se ut</h1>
<p class="subtitle !opacity-100">Eldre systemer må flyttes. I fase 4 kan agenter gjøre grovarbeidet <span class="chip amber align-middle ml-2">eksempel</span></p>

::default::
<div class="my-auto">
  <ol class="grid grid-cols-5 list-none !m-0 !p-0 text-center" aria-label="Migreringsflyt fra gammelt til nytt system">
    <li class="relative flex flex-col items-center gap-2 !m-0 px-3">
      <span class="i-carbon-application text-3xl text-slate-600" aria-hidden="true"></span>
      <span class="i-carbon-arrow-right absolute right-0 top-1 translate-x-1/2 text-2xl text-slate-500" aria-hidden="true"></span>
      <h3 class="!m-0 !text-base">Gammelt system</h3>
    </li>
    <li class="relative flex flex-col items-center gap-2 !m-0 px-3">
      <span class="i-carbon-document-view text-3xl text-blue-700" aria-hidden="true"></span>
      <span class="i-carbon-arrow-right absolute right-0 top-1 translate-x-1/2 text-2xl text-slate-500" aria-hidden="true"></span>
      <h3 class="!m-0 !text-base">Lesende MCP-server</h3>
      <span class="chip amber">eksempel</span>
    </li>
    <li class="relative flex flex-col items-center gap-2 !m-0 px-3">
      <img class="size-8" src="/icons/fleet/nav-fleet.svg?v=8" alt="" />
      <span class="i-carbon-arrow-right absolute right-0 top-1 translate-x-1/2 text-2xl text-slate-500" aria-hidden="true"></span>
      <h3 class="!m-0 !text-base">Agent skriver PR-er i fleet-runtime</h3>
      <span class="text-xs">Skills <span class="chip amber">eksempel</span></span>
    </li>
    <li class="relative flex flex-col items-center gap-2 !m-0 px-3">
      <span class="i-carbon-compare text-3xl text-blue-700" aria-hidden="true"></span>
      <span class="i-carbon-arrow-right absolute right-0 top-1 translate-x-1/2 text-2xl text-slate-500" aria-hidden="true"></span>
      <h3 class="!m-0 !text-base">Likhetstest med Dolly</h3>
      <span class="chip amber">eksempel</span>
    </li>
    <li class="flex flex-col items-center gap-2 !m-0 px-3">
      <span class="i-carbon-application text-3xl text-blue-700" aria-hidden="true"></span>
      <h3 class="!m-0 !text-base">Samme rute, nytt system</h3>
      <span class="chip amber">eksempel</span>
    </li>
  </ol>
  <p class="footnote">Ingen brukerdata. Data om saker flyttes utenfor Fleet.</p>
</div>

::footer::
<span class="font-mono text-sm opacity-70">nav-fleet · gjeldende retning</span>

<!--
- Dette er et eksempel under fase 4, ikke en egen fase. Ingen team gjør dette i dag
- Poenget er å vise hva de samme byggeklossene kan brukes til når team skal flytte av eldre systemer:
  1) Lesende MCP-server (eksempel) eksponerer kode, skjema, batchjobber og kontrakter fra det eldre systemet, uten data
  2) Migreringsoppskrifter som Skills (eksempel) sikrer at agentene alltid bruker nyeste godkjente oppskrift
  3) fleet-runtime (visjon, ikke bygget) kan kjøre masse-migrering på tvers av repoer i sandkasse og opprette én PR per app. Teamet godkjenner hver PR, og Pause eller Fjern tilgang stopper batchen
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
