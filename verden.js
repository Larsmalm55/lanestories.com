// Hyttespillet: felles data for nettsiden og serverfunksjonene (hytter, årstider, figurer).
// Endres her, så får både siden og fortelleren det samme.

export const HYTTER = {
  fjellvann: {
    navn: 'Fjellhytta',
    kort: 'Tømmerhytte med torvtak ved et fjellvann på Vestlandet',
    om: 'En mørkbeiset laftet tømmerhytte med torvtak ved et lite fjellvann på Vestlandet, med bjørk og furu rundt og et fjell bak. Stue med peis, kjøkken med langbord, to soverom og hems. Vedfyrt badstue nede ved vannet, robåt og ørret i vannet, jaktterreng rundt. Ingen vei helt fram; siste stykket går man sti. Strøm fra solceller, vann fra bekken.',
    bilde: 'a dark-stained log cabin with a turf roof beside a small mountain lake in western Norway, birch and pine, a mountain behind',
    steder: {
      tunet:   { navn: 'Tunet',   ved: 'ute på tunet foran hytta', bilde: 'the yard in front of the log cabin' },
      stua:    { navn: 'Stua',    ved: 'i stua, med peisen og den store sofaen', inne: 1, ovn: 1, bilde: 'a cosy log cabin living room with a stone fireplace' },
      kjokken: { navn: 'Kjøkkenet', ved: 'rundt langbordet på kjøkkenet', inne: 1, bilde: 'a rustic cabin kitchen with a long wooden table' },
      badstua: { navn: 'Badstua', ved: 'i den vedfyrte badstua nede ved vannet', bilde: 'a small wood-fired sauna hut by the lake' },
      vannet:  { navn: 'Vannet',  ved: 'nede ved vannet, med robåten og fiskeplassene', bilde: 'the shore of a mountain lake with a wooden rowing boat' },
      skogen:  { navn: 'Skogen',  ved: 'i skogen og på myrene rundt vannet', bilde: 'birch forest and bog around a mountain lake' },
      fjellet: { navn: 'Fjellet', ved: 'oppe på fjellet bak hytta', bilde: 'a mountain top above a lake with a wide view' },
    },
  },
  fjord: {
    navn: 'Sjøhytta',
    kort: 'Gammel sjøhytte og naust innerst i en fjord',
    om: 'En gammel kvitmalt sjøhytte med naust og brygge innerst i en smal fjord, med bratte lier og fosser rundt. Stue med vedovn og utsikt over fjorden, lite kjøkken, tre soverom. Naustet har en gammel snekke og fiskeutstyr; det er makrell om sommeren og sei og torsk hele året. Stien opp lia går til en gammel stølsvoll.',
    bilde: 'an old white-painted wooden sea cabin with a boathouse and a jetty at the end of a narrow Norwegian fjord, steep green slopes and waterfalls',
    steder: {
      tunet:  { navn: 'Tunet',   ved: 'på tunet mellom hytta og naustet', bilde: 'the yard between a white wooden cabin and a boathouse by a fjord' },
      stua:   { navn: 'Stua',    ved: 'i stua med vedovnen og vinduet mot fjorden', inne: 1, ovn: 1, bilde: 'a cosy old cabin living room with a wood stove and a window over a fjord' },
      naustet:{ navn: 'Naustet', ved: 'i naustet med snekka og garnene', inne: 1, bilde: 'inside an old wooden boathouse with a small wooden boat and fishing nets' },
      brygga: { navn: 'Brygga',  ved: 'ute på brygga ved fjorden', bilde: 'a wooden jetty on a calm fjord' },
      sjoen:  { navn: 'På sjøen', ved: 'ute på fjorden i snekka', bilde: 'a small wooden boat out on a Norwegian fjord' },
      lia:    { navn: 'Lia',     ved: 'oppe i lia på stien mot stølen', bilde: 'a steep path up a green fjord slope towards an old summer farm' },
    },
  },
  skog: {
    navn: 'Skogskoia',
    kort: 'Koie i granskogen ved en elv på Østlandet',
    om: 'En liten tømmerkoie dypt i granskogen på Østlandet, ved en stilleflytende elv og store myrer. Ett rom med vedovn og fire køyer, utedo og en liten vedbod. Skogsbilvei de siste kilometerne. Elva har harr og ørret; i skogen er det elg, rådyr, skogsfugl og bær. Ingen strøm, bare parafinlamper og stearinlys.',
    bilde: 'a small log hut deep in a spruce forest in eastern Norway, beside a slow river and wide bogs',
    steder: {
      tunet:  { navn: 'Tunet',   ved: 'på tunet foran koia, med bålplassen', bilde: 'a fire pit in front of a small log hut in a spruce forest' },
      koia:   { navn: 'Koia',    ved: 'inne i koia, med vedovnen og køyene', inne: 1, ovn: 1, bilde: 'inside a small log hut with a wood stove, bunk beds and paraffin lamps' },
      elva:   { navn: 'Elva',    ved: 'nede ved elva, med fiskeplassene', bilde: 'a slow river in a spruce forest' },
      skogen: { navn: 'Skogen',  ved: 'inne i granskogen', bilde: 'a dense old spruce forest' },
      myra:   { navn: 'Myra',    ved: 'ute på den store myra', bilde: 'a wide open bog with small pines' },
      aasen:  { navn: 'Åsen',    ved: 'oppe på åsen med utsikt over skogene', bilde: 'a forested ridge with a view over endless spruce forests' },
    },
  },
};

export const AARSTIDER = {
  vaar:   { navn: 'Vår',    tekst: 'mai. Snøen smelter, bekkene flommer, isen går, lyse kvelder og fuglesang', temp: 6,  bilde: 'late spring, melting snow' },
  sommer: { navn: 'Sommer', tekst: 'juli. Lyse netter, varmt nok til å bade, mygg i skumringen', temp: 21, bilde: 'summer, bright evening light' },
  hoest:  { navn: 'Høst',   tekst: 'september. Jakttid, kjølige morgener, gule bjørker, bær på myra', temp: 9, bilde: 'autumn, golden birch leaves' },
  vinter: { navn: 'Vinter', tekst: 'februar. Snø til knærne, is på vannet, kort dag, stjerneklart og kaldt', temp: -9, bilde: 'winter, deep snow' },
};

// Ferdiglagde gjester. Alle er oppdiktede voksne. «utseende» brukes når bilder lages.
export const FIGURER = {
  oddvar: { navn: 'Oddvar Kleppe', alder: 61, rolle: 'Pensjonert los', liker: 'Fluefiske, kaffe på bål',
    om: 'Pensjonert los fra Florø. Fluefisker, tørrvittig, snakker med vestlandsk tonefall og sier mye med få ord. Mistet kona Randi for tre år siden og har lært seg å lage mat etter det. Har en båt han aldri blir ferdig med å pusse opp.',
    utseende: 'a weathered Norwegian man aged 61 with a short grey beard, blue eyes and a dark blue wool sweater' },
  ingrid: { navn: 'Ingrid Sæle', alder: 36, rolle: 'Veterinær', liker: 'Jakt, lange turer',
    om: 'Veterinær på bygda, vokst opp på gård i Sogn. Jeger, praktisk og direkte, ler høyt og ofte. Tar ansvar uten å spørre. Har en samboer hun er usikker på om hun vil gifte seg med.',
    utseende: 'a Norwegian woman aged 36 with a red-blonde braid, freckles and a green field jacket' },
  amir: { navn: 'Amir Haddad', alder: 43, rolle: 'Kokk i Bergen', liker: 'Bålmat, historier',
    om: 'Kokk med egen liten restaurant i Bergen. Kom fra Aleppo som femtenåring. Varm, nysgjerrig og pratsom, elsker norske mattradisjoner og blander dem med sine egne. Savner moren sin, som bor i Tyrkia.',
    utseende: 'a Syrian-Norwegian man aged 43 with short dark hair, a neat dark beard, warm brown eyes and a checked flannel shirt' },
  siri: { navn: 'Siri Nygård', alder: 27, rolle: 'Geologistudent', liker: 'Klatring, ski, stein',
    om: 'Masterstudent i geologi fra Tromsø. Klatrer og går randonné, nerdete om stein og breer, litt rastløs og vil helst være ute. Ærlig til det brutale, men snill.',
    utseende: 'a Norwegian woman aged 27 with short dark-blonde hair, a lean athletic build and a bright orange fleece' },
  bjornerik: { navn: 'Bjørn-Erik Holm', alder: 68, rolle: 'Pensjonert lektor', liker: 'Kortspill, lokalhistorie',
    om: 'Pensjonert lektor i historie og norsk. Elsker kortspill (vri åtter, kasino, whist), lokalhistorie og gamle sagn. Hører dårlig på venstre øre og later som han ikke gjør det. Har barnebarn han viser bilder av.',
    utseende: 'a Norwegian man aged 68 with thin white hair, round glasses, a cardigan and a friendly smile' },
  hanne: { navn: 'Hanne Vik', alder: 49, rolle: 'Naturfotograf', liker: 'Morgenlys, stillhet',
    om: 'Naturfotograf som har levd av bildene sine i tjue år. Stille, observant, med tørr humor. Står opp før alle andre for å få morgenlyset. Skilt, med en voksen datter som studerer i Trondheim.',
    utseende: 'a Norwegian woman aged 49 with long grey-streaked dark hair, a weathered face and a camera around her neck' },
};

// Handlinger: tekst som blir en scene, minutter som går, og om de passer for et sted eller en årstid.
export const HANDLINGER = [
  { id: 'peis',   tekst: 'Fyr i ovnen',        scene: 'tenner opp i ovnen og legger på mer ved', min: 15, ovn: true },
  { id: 'kaffe',  tekst: 'Kok kaffe',          scene: 'koker kaffe og finner fram kopper', min: 15 },
  { id: 'mat',    tekst: 'Lag middag',         scene: 'begynner å lage middag', min: 60 },
  { id: 'fisk',   tekst: 'Fisk',               scene: 'finner fram fiskestanga og begynner å fiske', min: 90, ute: true },
  { id: 'jakt',   tekst: 'Gå på jakt',         scene: 'tar med jaktutstyret og går ut for å se etter vilt', min: 150, ute: true, aarstid: 'hoest' },
  { id: 'kort',   tekst: 'Spill kort',         scene: 'finner fram en kortstokk', min: 45, inne: true },
  { id: 'tur',    tekst: 'Gå en tur',          scene: 'går en tur i nærheten', min: 60, ute: true },
  { id: 'vent',   tekst: 'Vent og se',         scene: 'blir sittende en stund og ser hva som skjer', min: 30, moete: 0.45 },
  { id: 'sov',    tekst: 'Legg deg',           scene: 'legger seg for natta', min: 0, natt: true },
];
