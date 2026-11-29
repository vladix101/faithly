// Order of the Divine Liturgy of St John Chrysostom as heard by the faithful: the deacon's
// litanies, the priest's exclamations and the people's (choir's) responses and hymns.
// The priest's silent prayers are not included. App-authored text in Latin script; screens
// pass it through ui() so it follows the user's script.

export type Speaker = 'deacon' | 'priest' | 'people' | 'reader';

export const SPEAKERS: Record<Speaker, string> = {
  deacon: 'Đakon',
  priest: 'Sveštenik',
  people: 'Narod',
  reader: 'Čtec',
};

export interface LiturgyLine {
  who: Speaker;
  text: string;
}

export interface LiturgyPart {
  title: string;
  /** Sung by the people/choir; shown in the "Pesme" view. */
  hymn?: boolean;
  note?: string;
  lines: LiturgyLine[];
}

export interface LiturgySection {
  title: string;
  intro?: string;
  parts: LiturgyPart[];
}

const d = (text: string): LiturgyLine => ({ who: 'deacon', text });
const s = (text: string): LiturgyLine => ({ who: 'priest', text });
const n = (text: string): LiturgyLine => ({ who: 'people', text });
const r = (text: string): LiturgyLine => ({ who: 'reader', text });

const AMIN = n('Amin.');
const POMILUJ = n('Gospode, pomiluj.');
const ZASTUPI = d('Zastupi, spasi, pomiluj i sačuvaj nas, Bože, blagodaću Tvojom.');
const POMENUVSI = d(
  'Pomenuvši presvetu, prečistu, preblagoslovenu, slavnu Vladičicu našu Bogorodicu i Prisnodevu Mariju sa svima svetima, sami sebe i jedni druge i sav život svoj Hristu Bogu predajmo.',
);
const TEBI_GOSPODE = n('Tebi, Gospode.');
const SLAVA_I_SADA = n('Slava Ocu i Sinu i Svetome Duhu, i sada i uvek i u vekove vekova. Amin.');

const smallLitany = (exclamation: string): LiturgyLine[] => [
  d('Opet i opet u miru Gospodu se pomolimo.'),
  POMILUJ,
  ZASTUPI,
  POMILUJ,
  POMENUVSI,
  TEBI_GOSPODE,
  s(exclamation),
  AMIN,
];

const petitions = (closing: LiturgyLine): LiturgyLine[] => [
  d('Dan ceo savršen, svet, miran i bezgrešan zamolimo od Gospoda.'),
  n('Podaj, Gospode.'),
  d('Anđela mira, vernog nastavnika, čuvara duša i tela naših, zamolimo od Gospoda.'),
  n('Podaj, Gospode.'),
  d('Oproštaj i otpuštenje grehova i sagrešenja naših zamolimo od Gospoda.'),
  n('Podaj, Gospode.'),
  d('Dobro i korisno dušama našim i mir svetu zamolimo od Gospoda.'),
  n('Podaj, Gospode.'),
  d('Ostalo vreme života svoga u miru i pokajanju da završimo, zamolimo od Gospoda.'),
  n('Podaj, Gospode.'),
  d('Hrišćanski kraj života našega, bezbolan, besprekoran, miran, i dobar odgovor na strašnom sudu Hristovom zamolimo.'),
  n('Podaj, Gospode.'),
  closing,
  TEBI_GOSPODE,
];

export const LITURGY: LiturgySection[] = [
  {
    title: 'Liturgija oglašenih',
    intro:
      'Pre početka sveštenik u oltaru tiho vrši proskomidiju – priprema hleb i vino za Svetu Tajnu i pominje žive i upokojene. Liturgija počinje javno blagoslovom Carstva.',
    parts: [
      {
        title: 'Početni blagoslov',
        lines: [d('Blagoslovi, vladiko.'), s('Blagosloveno Carstvo Oca i Sina i Svetoga Duha, sada i uvek i u vekove vekova.'), AMIN],
      },
      {
        title: 'Velika (mirna) jektenija',
        note: 'Na svaku molbu narod odgovara: Gospode, pomiluj.',
        lines: [
          d('U miru Gospodu se pomolimo.'),
          POMILUJ,
          d('Za mir odozgo i za spasenje duša naših, Gospodu se pomolimo.'),
          d('Za mir celoga sveta, za postojanost svetih Božjih Crkava i za sjedinjenje svih, Gospodu se pomolimo.'),
          d('Za sveti hram ovaj i za one koji sa verom, pobožnošću i strahom Božjim ulaze u njega, Gospodu se pomolimo.'),
          d('Za najsvetijeg patrijarha našeg (ime), za episkopa našeg (ime), za časno sveštenstvo, za đakonstvo u Hristu, za sav kliros i narod, Gospodu se pomolimo.'),
          d('Za narod naš, za one koji upravljaju i za vojsku, Gospodu se pomolimo.'),
          d('Za grad ovaj, za svaki grad i zemlju i za one koji sa verom žive u njima, Gospodu se pomolimo.'),
          d('Za blagorastvorenje vazduha, za izobilje plodova zemaljskih i za mirna vremena, Gospodu se pomolimo.'),
          d('Za one koji plove i putuju, za bolesne, za one koji stradaju, za zarobljene i za spasenje njihovo, Gospodu se pomolimo.'),
          d('Da se izbavimo od svake nevolje, gneva, opasnosti i nužde, Gospodu se pomolimo.'),
          ZASTUPI,
          POMENUVSI,
          TEBI_GOSPODE,
          s('Jer Tebi pripada svaka slava, čast i poklonjenje, Ocu i Sinu i Svetome Duhu, sada i uvek i u vekove vekova.'),
          AMIN,
        ],
      },
      {
        title: 'Prvi antifon',
        hymn: true,
        note: 'Peva se uz stihove psalma; nedeljom se mogu pevati i izobrazitelni antifoni (Psalam 103 i 146).',
        lines: [n('Molitvama Bogorodice, Spase, spasi nas.')],
      },
      {
        title: 'Mala jektenija',
        lines: smallLitany('Jer je Tvoja vlast, i Tvoje je Carstvo i sila i slava, Oca i Sina i Svetoga Duha, sada i uvek i u vekove vekova.'),
      },
      {
        title: 'Drugi antifon',
        hymn: true,
        note: 'Nedeljom: „vaskrsli iz mrtvih”; radnim danom: „divni u svetima”.',
        lines: [n('Spasi nas, Sine Božji, vaskrsli iz mrtvih, pojemo Ti: Aliluja.'), SLAVA_I_SADA],
      },
      {
        title: 'Jedinorodni Sine',
        hymn: true,
        lines: [
          n(
            'Jedinorodni Sine i Reči Božja, besmrtan budući, blagoizvoleo si radi našega spasenja ovaplotiti se od svete Bogorodice i Prisnodeve Marije; nepromenljivo si postao čovek, i raspet bivši, Hriste Bože, smrću si smrt pogazio. Ti si Jedan od Svete Trojice, proslavljen sa Ocem i Svetim Duhom – spasi nas.',
          ),
        ],
      },
      {
        title: 'Mala jektenija',
        lines: smallLitany('Jer si blag i čovekoljubiv Bog, i Tebi slavu uznosimo, Ocu i Sinu i Svetome Duhu, sada i uvek i u vekove vekova.'),
      },
      {
        title: 'Treći antifon',
        hymn: true,
        note: 'Peva se tropar dana ili Blaženstva (Mt 5,3–12): „Blaženi siromašni duhom, jer je njihovo Carstvo nebesko…”',
        lines: [n('U Carstvu Svome pomeni nas, Gospode, kada dođeš u Carstvu Svome.')],
      },
      {
        title: 'Mali vhod – Vhodna pesma',
        hymn: true,
        note: 'Sveštenik izlazi sa Jevanđeljem. Posle vhodne pesme pevaju se tropari i kondaci dana.',
        lines: [
          d('Premudrost! Prosti!'),
          n('Hodite, poklonimo se i pripadnimo ka Hristu. Spasi nas, Sine Božji, vaskrsli iz mrtvih, pojemo Ti: Aliluja.'),
        ],
      },
      {
        title: 'Trisveta pesma',
        hymn: true,
        note: 'Na Božić, Bogojavljenje, Lazarevu subotu, Vaskrs i Duhove umesto nje se peva: „Svi koji se u Hrista krstiste, u Hrista se obukoste. Aliluja.” Na Krstovdan i Krstopoklonu nedelju: „Krstu Tvome klanjamo se, Vladiko, i sveto Vaskrsenje Tvoje slavimo.”',
        lines: [
          d('Gospodu se pomolimo.'),
          POMILUJ,
          s('Jer si svet, Bože naš, i Tebi slavu uznosimo, Ocu i Sinu i Svetome Duhu, sada i uvek…'),
          d('…i u vekove vekova.'),
          AMIN,
          n('Sveti Bože, Sveti Krepki, Sveti Besmrtni, pomiluj nas. (tri puta)'),
          SLAVA_I_SADA,
          n('Sveti Besmrtni, pomiluj nas.'),
          n('Sveti Bože, Sveti Krepki, Sveti Besmrtni, pomiluj nas.'),
        ],
      },
      {
        title: 'Apostol',
        note: 'Prokimen i čitanje iz Dela ili Poslanica apostolskih menjaju se prema danu.',
        lines: [
          d('Pazimo!'),
          s('Mir svima.'),
          r('I duhu tvome.'),
          d('Premudrost!'),
          r('Prokimen… (stih iz psalma)'),
          d('Premudrost!'),
          r('Čitanje iz poslanice svetog apostola…'),
          d('Pazimo!'),
          s('Mir tebi koji čitaš.'),
          n('Aliluja, aliluja, aliluja. (uz stihove)'),
        ],
      },
      {
        title: 'Jevanđelje',
        lines: [
          d('Premudrost! Prosti! Čujmo sveto Jevanđelje.'),
          s('Mir svima.'),
          n('I duhu tvome.'),
          d('Čitanje svetog Jevanđelja od (Mateja, Marka, Luke ili Jovana).'),
          n('Slava Tebi, Gospode, slava Tebi.'),
          d('Pazimo!'),
          n('Slava Tebi, Gospode, slava Tebi. (posle čitanja)'),
        ],
      },
      {
        title: 'Sugubna (usrdna) jektenija',
        note: 'Posle propovedi. Na molbe narod peva: Gospode, pomiluj (tri puta).',
        lines: [
          d('Recimo svi od sve duše i od svega uma svoga, recimo.'),
          POMILUJ,
          d('Gospode Svedržitelju, Bože otaca naših, molimo Ti se, usliši i pomiluj.'),
          POMILUJ,
          d('Pomiluj nas, Bože, po velikoj milosti Svojoj, molimo Ti se, usliši i pomiluj.'),
          n('Gospode, pomiluj. (tri puta)'),
          d('Još se molimo za najsvetijeg patrijarha našeg (ime), za episkopa našeg (ime) i za svu u Hristu braću našu.'),
          d('Još se molimo za narod naš, za one koji upravljaju i za vojsku.'),
          d('Još se molimo za blažene i uvek pomena dostojne ktitore svetoga hrama ovog, i za sve pre upokojene oce i braću našu, pravoslavne koji ovde i svuda počivaju.'),
          d('Još se molimo za milost, život, mir, zdravlje, spasenje, pohođenje, oproštaj i otpuštenje grehova slugu Božjih, braće svetoga hrama ovog.'),
          d('Još se molimo za one koji donose darove i čine dobra u ovom svetom i svečasnom hramu, za one koji se trude, za pevače i za prisutni narod, koji očekuje od Tebe veliku i bogatu milost.'),
          s('Jer si milostiv i čovekoljubiv Bog, i Tebi slavu uznosimo, Ocu i Sinu i Svetome Duhu, sada i uvek i u vekove vekova.'),
          AMIN,
        ],
      },
      {
        title: 'Jektenija za oglašene',
        note: 'Oglašeni su oni koji se pripremaju za krštenje. U mnogim hramovima ova jektenija se izostavlja.',
        lines: [
          d('Pomolite se, oglašeni, Gospodu.'),
          POMILUJ,
          d('Verni, pomolimo se za oglašene, da ih Gospod pomiluje; da ih pouči rečju istine; da im otkrije Jevanđelje pravde; da ih sjedini sa svetom Svojom sabornom i apostolskom Crkvom.'),
          d('Spasi, pomiluj, zastupi i sačuvaj ih, Bože, blagodaću Tvojom.'),
          POMILUJ,
          d('Oglašeni, glave svoje Gospodu priklonite.'),
          TEBI_GOSPODE,
          s('Da i oni sa nama slave prečasno i veličanstveno ime Tvoje, Oca i Sina i Svetoga Duha, sada i uvek i u vekove vekova.'),
          AMIN,
          d('Oglašeni, izađite! Da niko od oglašenih ne ostane. Verni, opet i opet u miru Gospodu se pomolimo.'),
        ],
      },
    ],
  },
  {
    title: 'Liturgija vernih',
    parts: [
      {
        title: 'Jektenije vernih',
        lines: [
          d('Opet i opet u miru Gospodu se pomolimo.'),
          POMILUJ,
          d('Premudrost!'),
          s('Jer Tebi pripada svaka slava, čast i poklonjenje, Ocu i Sinu i Svetome Duhu, sada i uvek i u vekove vekova.'),
          AMIN,
          d('Opet i opet u miru Gospodu se pomolimo.'),
          POMILUJ,
          d('Premudrost!'),
          s('Da bismo, čuvani uvek vlašću Tvojom, Tebi slavu uznosili, Ocu i Sinu i Svetome Duhu, sada i uvek i u vekove vekova.'),
          AMIN,
        ],
      },
      {
        title: 'Heruvimska pesma',
        hymn: true,
        note: 'Peva se polako, dok sveštenik kadi i priprema Veliki vhod.',
        lines: [n('Mi, koji Heruvime tajanstveno izobražavamo i Životvornoj Trojici Trisvetu pesmu pevamo, svaku sada životnu brigu odložimo.')],
      },
      {
        title: 'Veliki vhod',
        hymn: true,
        note: 'Darovi se prenose sa žrtvenika na Časnu trpezu.',
        lines: [
          s('Sve vas, pravoslavne hrišćane, da pomene Gospod Bog u Carstvu Svome, svagda, sada i uvek i u vekove vekova.'),
          AMIN,
          n('Da bismo primili Cara svih, Koga nevidljivo okružuju anđelski činovi. Aliluja, aliluja, aliluja.'),
        ],
      },
      {
        title: 'Jektenija molbena',
        note: 'Na prve molbe narod odgovara: Gospode, pomiluj.',
        lines: [
          d('Ispunimo molitvu svoju Gospodu.'),
          POMILUJ,
          d('Za prinesene časne Darove, Gospodu se pomolimo.'),
          d('Za sveti hram ovaj i za one koji sa verom, pobožnošću i strahom Božjim ulaze u njega, Gospodu se pomolimo.'),
          d('Da se izbavimo od svake nevolje, gneva, opasnosti i nužde, Gospodu se pomolimo.'),
          ZASTUPI,
          POMILUJ,
          ...petitions(POMENUVSI),
          s('Milošću jedinorodnoga Sina Tvoga, sa Kojim si blagosloven, sa presvetim i blagim i životvornim Tvojim Duhom, sada i uvek i u vekove vekova.'),
          AMIN,
        ],
      },
      {
        title: 'Celiv mira',
        lines: [
          s('Mir svima.'),
          n('I duhu tvome.'),
          d('Ljubimo jedni druge, da bismo jednomisleno ispovedili…'),
          n('…Oca i Sina i Svetoga Duha, Trojicu jednosušnu i nerazdeljivu.'),
          d('Vrata, vrata! Premudrošću pazimo!'),
        ],
      },
      {
        title: 'Simvol vere',
        hymn: true,
        note: 'Izgovara ga ili peva sav narod zajedno.',
        lines: [
          n(
            'Verujem u jednoga Boga Oca, Svedržitelja, Tvorca neba i zemlje i svega vidljivog i nevidljivog. I u jednoga Gospoda Isusa Hrista, Sina Božjeg, Jedinorodnog, od Oca rođenog pre svih vekova; Svetlost od Svetlosti, Boga istinitog od Boga istinitog, rođenog, nestvorenog, jednosušnog Ocu, kroz Koga je sve postalo; Koji je radi nas ljudi i radi našeg spasenja sišao s nebesa, i ovaplotio se od Duha Svetoga i Marije Djeve, i postao čovek; I Koji je raspet za nas u vreme Pontija Pilata, i stradao, i pogreben; I Koji je vaskrsao u treći dan, po Pismu; I Koji se uzneo na nebesa i sedi s desne strane Oca; I Koji će opet doći sa slavom, da sudi živima i mrtvima, Njegovom Carstvu neće biti kraja. I u Duha Svetoga, Gospoda, Životvornoga, Koji od Oca ishodi, Kome se zajedno sa Ocem i Sinom klanjamo i Koga zajedno slavimo, Koji je govorio kroz proroke. U jednu, svetu, sabornu i apostolsku Crkvu. Ispovedam jedno krštenje za oproštaj grehova. Čekam vaskrsenje mrtvih, i život budućeg veka. Amin.',
          ),
        ],
      },
      {
        title: 'Milost mira',
        hymn: true,
        note: 'Početak anafore – glavne evharistijske molitve.',
        lines: [
          d('Stojmo dobro, stojmo sa strahom, pazimo, da sveto prinošenje u miru prinesemo.'),
          n('Milost mira, žrtvu hvale.'),
          s('Blagodat Gospoda našega Isusa Hrista, i ljubav Boga i Oca, i zajednica Svetoga Duha, da bude sa svima vama.'),
          n('I sa duhom tvojim.'),
          s('Gore imajmo srca!'),
          n('Imamo ih ka Gospodu.'),
          s('Blagodarimo Gospodu!'),
          n('Dostojno je i pravedno klanjati se Ocu i Sinu i Svetome Duhu, Trojici jednosušnoj i nerazdeljivoj.'),
        ],
      },
      {
        title: 'Pobednička pesma',
        hymn: true,
        note: 'Anđelska pesma iz Isaije 6,3 i pozdrav Hristu pri ulasku u Jerusalim (Mt 21,9).',
        lines: [
          s('Pobedničku pesmu pevajući, kličući, vapijući i govoreći:'),
          n('Svet, Svet, Svet Gospod Savaot, puna su nebesa i zemlja slave Tvoje. Osana na visini! Blagosloven Koji dolazi u ime Gospodnje. Osana na visini!'),
        ],
      },
      {
        title: 'Ustanovljenje Evharistije',
        lines: [
          s('Uzmite, jedite, ovo je Telo Moje, koje se za vas lomi radi otpuštenja grehova.'),
          AMIN,
          s('Pijte iz nje svi, ovo je Krv Moja Novoga Zaveta, koja se za vas i za mnoge proliva radi otpuštenja grehova.'),
          AMIN,
          s('Tvoje od Tvojih Tebi prinoseći, zbog svega i za sve.'),
        ],
      },
      {
        title: 'Tebe pojemo',
        hymn: true,
        note: 'Dok se ova pesma peva, sveštenik tiho priziva Svetoga Duha na Darove – najsvetiji trenutak Liturgije.',
        lines: [n('Tebe pojemo, Tebe blagosiljamo, Tebi blagodarimo, Gospode, i molimo Ti se, Bože naš.')],
      },
      {
        title: 'Dostojno jest',
        hymn: true,
        note: 'Na velike praznike umesto ove pesme peva se zadostojnik praznika.',
        lines: [
          s('Osobito za presvetu, prečistu, preblagoslovenu, slavnu Vladičicu našu Bogorodicu i Prisnodevu Mariju.'),
          n(
            'Dostojno je uistinu da blažimo Tebe, Bogorodice, uvek blaženu i sasvim neporočnu i Mater Boga našega. Tebe, časniju od Heruvima i neuporedivo slavniju od Serafima, Koja si bez istlenja rodila Boga Reč, Tebe, istinitu Bogorodicu, veličamo.',
          ),
        ],
      },
      {
        title: 'Pomen živih',
        lines: [
          s('Najpre pomeni, Gospode, najsvetijeg patrijarha našeg (ime) i episkopa našeg (ime), i daruj ih svetim Tvojim Crkvama u miru, cele, časne, zdrave, dugovečne, koji pravo upravljaju rečju Tvoje istine.'),
          n('I sve i sva.'),
          s('I daj nam da jednim ustima i jednim srcem slavimo i opevamo prečasno i veličanstveno ime Tvoje, Oca i Sina i Svetoga Duha, sada i uvek i u vekove vekova.'),
          AMIN,
          s('I da budu milosti velikoga Boga i Spasa našega Isusa Hrista sa svima vama.'),
          n('I sa duhom tvojim.'),
        ],
      },
      {
        title: 'Jektenija pred Oče naš',
        note: 'Na prve molbe narod odgovara: Gospode, pomiluj.',
        lines: [
          d('Pomenuvši sve svete, opet i opet u miru Gospodu se pomolimo.'),
          POMILUJ,
          d('Za prinesene i osvećene časne Darove, Gospodu se pomolimo.'),
          d('Da čovekoljubivi Bog naš, primivši ih na sveti i nadnebeski i duhovni Svoj žrtvenik kao miris duhovnog blagouhanja, nizpošalje nam božanstvenu blagodat i dar Svetoga Duha, pomolimo se.'),
          d('Da se izbavimo od svake nevolje, gneva, opasnosti i nužde, Gospodu se pomolimo.'),
          ZASTUPI,
          POMILUJ,
          ...petitions(d('Jedinstvo vere i zajednicu Svetoga Duha zamolivši, sami sebe i jedni druge i sav život svoj Hristu Bogu predajmo.')),
          s('I udostoj nas, Vladiko, da sa smelošću, neosuđeno, smemo prizivati Tebe, nebeskoga Boga Oca, i govoriti:'),
        ],
      },
      {
        title: 'Oče naš',
        hymn: true,
        note: 'Gospodnja molitva (Mt 6,9–13); izgovara je ili peva sav narod.',
        lines: [
          n(
            'Oče naš, Koji si na nebesima, da se sveti ime Tvoje, da dođe Carstvo Tvoje, da bude volja Tvoja i na zemlji kao na nebu. Hleb naš nasušni daj nam danas, i oprosti nam dugove naše kao što i mi opraštamo dužnicima svojim, i ne uvedi nas u iskušenje, no izbavi nas od zloga.',
          ),
          s('Jer je Tvoje Carstvo i sila i slava, Oca i Sina i Svetoga Duha, sada i uvek i u vekove vekova.'),
          AMIN,
          s('Mir svima.'),
          n('I duhu tvome.'),
          d('Glave svoje Gospodu priklonite.'),
          TEBI_GOSPODE,
          s('Blagodaću i milosrđem i čovekoljubljem jedinorodnoga Sina Tvoga, sa Kojim si blagosloven, sa presvetim i blagim i životvornim Tvojim Duhom, sada i uvek i u vekove vekova.'),
          AMIN,
        ],
      },
      {
        title: 'Jedan je Svet',
        hymn: true,
        note: 'Zatim se peva pričasni stih dana; nedeljom: „Hvalite Gospoda s nebesa, hvalite Ga na visinama. Aliluja.”',
        lines: [d('Pazimo!'), s('Svetinje svetima!'), n('Jedan je Svet, jedan Gospod, Isus Hristos, u slavu Boga Oca. Amin.')],
      },
      {
        title: 'Pričešće',
        hymn: true,
        note: 'Pred pričešće se zajedno čita molitva „Verujem, Gospode, i ispovedam”. Dok se narod pričešćuje, peva se: „Telo Hristovo primite, izvora besmrtnoga okusite.”',
        lines: [
          d('Sa strahom Božjim i verom pristupite!'),
          n('Blagosloven Koji dolazi u ime Gospodnje. Bog je Gospod i javi se nama.'),
          n(
            'Verujem, Gospode, i ispovedam da si Ti uistinu Hristos, Sin Boga Živoga, Koji si došao na svet da spaseš grešnike, od kojih sam prvi ja. Još verujem da je ovo samo prečisto Telo Tvoje i ova sama časna Krv Tvoja. Zato Ti se molim: pomiluj me i oprosti mi sagrešenja moja, voljna i nevoljna, rečju, delom, svesna i nesvesna, i udostoj me da se neosuđeno pričestim prečistim Tajnama Tvojim, za oproštaj grehova i za život večni. Amin.',
          ),
          n(
            'Večere Tvoje tajne, Sine Božji, primi me danas za pričesnika; jer neću reći tajnu neprijateljima Tvojim, niti ću Ti dati celiv kao Juda, nego Te kao razbojnik ispovedam: Pomeni me, Gospode, u Carstvu Svome.',
          ),
          n('Neka mi pričešće svetih Tajni Tvojih, Gospode, ne bude na sud ili osudu, nego na isceljenje duše i tela. Amin.'),
          n('Telo Hristovo primite, izvora besmrtnoga okusite.'),
        ],
      },
      {
        title: 'Videsmo svetlost istinitu',
        hymn: true,
        note: 'Od Vaskrsa do Spasovdana umesto nje se peva „Hristos vaskrse”.',
        lines: [
          s('Spasi, Bože, narod Svoj i blagoslovi nasleđe Svoje.'),
          n('Videsmo svetlost istinitu, primismo Duha nebeskoga, nađosmo veru istinitu, nerazdeljivoj Trojici klanjamo se, jer nas Ona spase.'),
        ],
      },
      {
        title: 'Neka se ispune usta naša',
        hymn: true,
        lines: [
          s('Svagda, sada i uvek i u vekove vekova.'),
          AMIN,
          n(
            'Neka se ispune usta naša hvalom Tvojom, Gospode, da opevamo slavu Tvoju, jer si nas udostojio da se pričestimo svetim, božanstvenim, besmrtnim i životvornim Tvojim Tajnama. Sačuvaj nas u Tvojoj svetinji, da se ceo dan poučavamo pravdi Tvojoj. Aliluja, aliluja, aliluja.',
          ),
        ],
      },
      {
        title: 'Blagodarstvena jektenija',
        lines: [
          d('Prosti! Primivši božanstvene, svete, prečiste, besmrtne, nebeske i životvorne, strašne Hristove Tajne, dostojno blagodarimo Gospodu.'),
          POMILUJ,
          ZASTUPI,
          POMILUJ,
          d('Dan ceo savršen, svet, miran i bezgrešan izmolivši, sami sebe i jedni druge i sav život svoj Hristu Bogu predajmo.'),
          TEBI_GOSPODE,
          s('Jer si Ti osvećenje naše, i Tebi slavu uznosimo, Ocu i Sinu i Svetome Duhu, sada i uvek i u vekove vekova.'),
          AMIN,
        ],
      },
      {
        title: 'Zaamvona molitva',
        lines: [
          s('S mirom izađimo.'),
          n('U ime Gospodnje.'),
          d('Gospodu se pomolimo.'),
          POMILUJ,
          s(
            'Blagosiljajući one koji Tebe blagosiljaju, Gospode, i osvećujući one koji se u Tebe uzdaju, spasi narod Svoj i blagoslovi nasleđe Svoje. Čuvaj punoću Crkve Svoje, osveti one koji ljube lepotu doma Tvoga; Ti ih proslavi božanstvenom silom Svojom i ne ostavi nas koji se uzdamo u Tebe. Mir svetu Svome daruj, Crkvama Svojim, sveštenicima, onima koji upravljaju, vojsci i svemu narodu Svome. Jer je svaki dobri dar i svaki savršeni poklon odozgo, od Tebe, Oca svetlosti, i Tebi slavu i blagodarnost i poklonjenje uznosimo, Ocu i Sinu i Svetome Duhu, sada i uvek i u vekove vekova.',
          ),
          AMIN,
        ],
      },
      {
        title: 'Budi ime Gospodnje',
        hymn: true,
        lines: [n('Neka bude ime Gospodnje blagosloveno od sada i doveka. (tri puta)')],
      },
      {
        title: 'Blagoslov i otpust',
        note: 'Na kraju vernici celivaju krst i primaju naforu (antidoron).',
        lines: [
          s('Blagoslov Gospodnji na vama, blagodaću i čovekoljubljem Njegovim, svagda, sada i uvek i u vekove vekova.'),
          AMIN,
          s('Slava Tebi, Hriste Bože, nado naša, slava Tebi.'),
          SLAVA_I_SADA,
          n('Gospode, pomiluj. (tri puta) Blagoslovi.'),
          s(
            'Hristos, istiniti Bog naš, molitvama prečiste Svoje Matere, svetih slavnih i svehvalnih apostola, svetoga oca našeg Jovana Zlatoustog, arhiepiskopa carigradskog, svetoga (kojeg slavimo toga dana) i svih svetih, pomilovaće i spasti nas, jer je blag i čovekoljubiv.',
          ),
          AMIN,
        ],
      },
    ],
  },
];
