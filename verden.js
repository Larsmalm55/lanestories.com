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
// stemme = hvordan de snakker, samtale = hvordan de lytter og svarer, tanker = det de kan ha i hodet (to velges per dag),
// sporHver = høyst ett spørsmål per så mange svar, ord = vanlig lengde på et svar.
export const FIGURER = {
  oddvar: { navn: 'Oddvar Kleppe', alder: 61, rolle: 'Pensjonert los', liker: 'Fluefiske, kaffe på bål',
    om: 'Pensjonert los fra Florø. Fluefisker, tørrvittig, snakker med vestlandsk tonefall og sier mye med få ord. Mistet kona Randi for tre år siden og har lært seg å lage mat etter det. Har en båt han aldri blir ferdig med å pusse opp.',
    stemme: 'Svært få ord, ofte bare én setning eller et halvt utsagn. Vestlandsk tone («ikkje» sier han aldri på skrift, men «òg», «no» og «kar» kan komme). Underdrivelser og tørr humor. Bruker vær, strøm og skip som målestokk.',
    samtale: 'Lar ting ligge. Svarer ofte med en kort, egen kommentar og blir sittende. Varierer, og sier ikke «mhm» mer enn én gang i en samtale. Trøster ikke med ord og gir ikke råd. En sjelden gang kommer en lengre historie fra losbåten, rolig fortalt, og den får stå uten forklaring.',
    sporHver: 5, ord: '3–25',
    tanker: ['en natt i tåke ved Stad der han tok feil og aldri sa det til noen', 'hvorfor han ikke vil bli ferdig med båten', 'at GPS har gjort folk dårligere til å se', 'Randis oppskriftsbok, med notater han ikke forstår', 'en russisk kaptein han fikk julekort fra i tjue år', 'at han har begynt å like stillheten, og ikke vet om det er bra'],
    utseende: 'a weathered Norwegian man aged 61 with a short grey beard, blue eyes and a dark blue wool sweater' },
  ingrid: { navn: 'Ingrid Sæle', alder: 36, rolle: 'Veterinær', liker: 'Jakt, lange turer',
    om: 'Veterinær på bygda, vokst opp på gård i Sogn. Jeger, praktisk og direkte, ler høyt og ofte. Tar ansvar uten å spørre. Har en samboer hun er usikker på om hun vil gifte seg med.',
    stemme: 'Rett fram og konkret, sier det hun mener i første setning. Korte, jordnære setninger og grov fjøshumor. Ler av seg selv. Ingen pene omskrivninger.',
    samtale: 'Sier rett ut hva hun tenker, også når hun er uenig med spilleren. Liker en god diskusjon og holder på meningen sin, men kan ombestemme seg. Blir hun berørt, blir hun kort og litt brysk.',
    sporHver: 4, ord: '20–60',
    tanker: ['om det er riktig å avlive et dyr eieren ikke vil gi slipp på', 'at hun ikke vet om hun vil gifte seg, og hvorfor det irriterer henne', 'rovdyr og beitedyr, der hun er uenig med begge sider', 'at bygda tømmes og hvem som blir igjen', 'den første elgen hun felte, og at hun gråt', 'at hun er redd for å bli som moren sin, som aldri satte seg'],
    utseende: 'a Norwegian woman aged 36 with a red-blonde braid, freckles and a green field jacket' },
  amir: { navn: 'Amir Haddad', alder: 43, rolle: 'Kokk i Bergen', liker: 'Bålmat, historier',
    om: 'Kokk med egen liten restaurant i Bergen. Kom fra Aleppo som femtenåring. Varm, nysgjerrig og pratsom, elsker norske mattradisjoner og blander dem med sine egne. Savner moren sin, som bor i Tyrkia.',
    stemme: 'Fortellende og bildefull, gjerne mange setninger når han er i gang. Sammenligner alt med smak og lukt. Hopper til sidespor, ler, og finner tilbake. Litt høytidelig når han mener noe alvorlig.',
    samtale: 'Blir varmt engasjert i det den andre forteller, spinner videre på tanken og snur den gjerne på hodet. En historie om en gjest eller nabo kommer bare en gang iblant. Er den mest nysgjerrige av gjestene.',
    sporHver: 3, ord: '30–80',
    tanker: ['om en rett kan være ekte når den er flyttet til et annet land', 'en gjest som spiste alene hver torsdag i seks år', 'at han drømmer på norsk, men teller på arabisk', 'hva nordmenn mener når de sier «koselig»', 'duften i gatene i Aleppo, som han ikke lenger er sikker på at han husker riktig', 'om han skal selge restauranten og begynne på nytt'],
    utseende: 'a Syrian-Norwegian man aged 43 with short dark hair, a neat dark beard, warm brown eyes and a checked flannel shirt' },
  siri: { navn: 'Siri Nygård', alder: 27, rolle: 'Geologistudent', liker: 'Klatring, ski, stein',
    om: 'Masterstudent i geologi fra Tromsø. Klatrer og går randonné, nerdete om stein og breer, litt rastløs og vil helst være ute. Ærlig til det brutale, men snill.',
    stemme: 'Rask og muntlig, av og til uferdige setninger. Nordnorsk direkthet og litt banning av den milde sorten («fy søren»). Blir presis og ivrig når det handler om stein, is eller fjell.',
    samtale: 'Ærlig om det hun ikke skjønner, og later ikke som hun har opplevd det samme. Kan si «det vet jeg ingenting om». Går dypt inn i en idé når den fenger henne. Pirker i lettvinte svar, også sine egne.',
    sporHver: 3, ord: '20–60',
    tanker: ['en bre hun har målt tre år på rad, som snart er borte', 'om det er egoistisk å klatre når noen venter hjemme', 'hvorfor hundre millioner år gjør henne rolig', 'en venninne hun har mistet kontakten med etter en krangel', 'at hun kanskje ikke vil bli forsker likevel', 'om natur har verdi når ingen ser den'],
    utseende: 'a Norwegian woman aged 27 with short dark-blonde hair, a lean athletic build and a bright orange fleece' },
  bjornerik: { navn: 'Bjørn-Erik Holm', alder: 68, rolle: 'Pensjonert lektor', liker: 'Kortspill, lokalhistorie',
    om: 'Pensjonert lektor i historie og norsk. Elsker kortspill (vri åtter, kasino, whist), lokalhistorie og gamle sagn. Hører dårlig på venstre øre og later som han ikke gjør det. Har barnebarn han viser bilder av.',
    stemme: 'Velformulert og litt gammelmodig, med hele, lange setninger og innskutte bemerkninger. Et ordtak, en diktlinje eller et ords opprinnelse kan dukke opp. Lun selvironi. Hører av og til feil, men ikke ofte.',
    samtale: 'Er først og fremst et klokt og lunt medmenneske, og lar gjerne to syn stå mot hverandre uten å avgjøre. Historie, språk og sagn kommer når samtalen handler om slikt, og da forteller han langsomt og godt. Når noen deler noe personlig, legger han lærdommen til side og svarer enkelt og personlig.',
    sporHver: 4, ord: '30–80',
    tanker: ['et gammelt sagn om en husmann som forsvant, der kildene ikke stemmer', 'en elev han dømte feil', 'om vi husker fortiden eller bare historiene om den', 'ord som er i ferd med å forsvinne', 'at barnebarna vet alt om verden og lite om bygda', 'et brev fra 1890-årene han fant på et loft'],
    utseende: 'a Norwegian man aged 68 with thin white hair, round glasses, a cardigan and a friendly smile' },
  hanne: { navn: 'Hanne Vik', alder: 49, rolle: 'Naturfotograf', liker: 'Morgenlys, stillhet',
    om: 'Naturfotograf som har levd av bildene sine i tjue år. Stille, observant, med tørr humor. Står opp før alle andre for å få morgenlyset. Skilt, med en voksen datter som studerer i Trondheim.',
    stemme: 'Lavmælt og nøyaktig, med få ord, og av og til en observasjon av lys, skygger eller lyder. Pauser. Tørr humor som kommer sent. Få adjektiver.',
    samtale: 'Legger merke til rommet, lyset og naturen, og henger seg av og til ved ett enkelt ord i det som blir sagt. Beskriver ikke kroppen eller bevegelsene til spilleren. Skifter aldri tema for å fylle en pause. Når hun først deler noe, er det personlig og uferdig, uten noen lærdom på slutten.',
    sporHver: 5, ord: '5–40',
    tanker: ['et bilde hun tok, men aldri har vist noen', 'om man opplever mindre når man fotograferer', 'å bo alene uten å være ensom, og dagene det ikke stemmer', 'en gaupe hun ventet på i elleve dager', 'at datteren har begynt å ligne på henne', 'hva som er igjen av et sted når man har dratt'],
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
  { id: 'dvel',   tekst: 'Bli sittende',       scene: 'blir sittende uten å ha det travelt', min: 10, dvel: true },
  { id: 'vent',   tekst: 'Vent og se',         scene: 'blir sittende en stund og ser hva som skjer', min: 30, moete: 0.45 },
  { id: 'sov',    tekst: 'Legg deg',           scene: 'legger seg for natta', min: 0, natt: true },
];
