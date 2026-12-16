// Ťahák k zápočtu z BZM: témy po prednáškach. "practice" vyberie k téme testové otázky (hľadá v otázke aj odpovedi).
const SECTIONS = [
  ['BM1', '🔐 BM1 – princípy a riziká'],
  ['BM2', '💾 BM2 – zálohovanie'],
  ['Kód', '🧑‍💻 Bezpečnosť v kóde'],
];

const LEARN_TOPICS = [
  // ================= BM1 =================
  {
    id: 'cia', sec: 'BM1', title: '🔺 CIA a DAD triáda',
    practice: /CIA|DAD|dôvern|integrit|dostupnosť|disclosure|data in use|InfoSec|chráni hlavne/i,
    intro: '<b>CIA</b> (aj AIC) je základný kameň celej kyberbezpečnosti. <b>DAD</b> je jej opak – útoky na jednotlivé princípy.',
    items: [
      { name: 'InfoSec vs IT vs kyberbezpečnosť', table: [
        ['InfoSec', 'všetky informácie: dokumenty, hlasové nahrávky, duševné vlastníctvo'],
        ['IT bezpečnosť', 'hardvér, softvér, firmvér, siete, spracúvané dáta'],
        ['Kyberbezpečnosť', 'všetko z IT bezpečnosti, čo je dostupné cez internet (dnes väčšina IT assetov)']],
        notes: ['Zákon č. 69/2018 Z. z., § 3: kybernetická bezpečnosť = stav, v ktorom siete a IS odolávajú konaniu, ktoré ohrozuje <b>dostupnosť, pravosť, integritu alebo dôvernosť</b>.'] },
      { name: 'Dôvernosť – Confidentiality', about: 'K informáciám majú prístup iba oprávnené osoby.',
        notes: ['Opatrenia: <b>šifrovanie, heslá</b>.', 'Porušenie (DAD): <b>Disclosure</b> – prezradenie.'] },
      { name: 'Integrita – Integrity', about: 'Informácie sú úplné, presné a nezmenené neautorizovaným zásahom.',
        notes: ['Opatrenia: <b>kontrolné súčty (checksums), digitálne podpisy</b>.', 'Porušenie (DAD): <b>Alteration</b> – zmena.',
          'Príklad z prednášky: lístky predané o 1:37, hoci predaj končil o 23:59 → porušená <b>integrita</b>.'] },
      { name: 'Dostupnosť – Availability', about: 'Systémy a dáta sú k dispozícii oprávneným vždy, keď ich potrebujú.',
        notes: ['Opatrenia: <b>záložné servery, load balancing, zálohovanie</b>.', 'Porušenie (DAD): <b>Destruction / Downtime</b>.'] },
      { name: 'Stavy dát', table: [
        ['Data at rest', 'uložené, nepoužívané → <b>šifrovanie</b>'],
        ['Data in transit', 'cestujú sieťou → <b>end-to-end šifrovanie</b>'],
        ['Data in use', 'aktívne používané → <b>need-to-know, least privilege</b>']] },
    ],
  },
  {
    id: 'iaaa', sec: 'BM1', title: '🪪 IAAA a autentifikácia',
    practice: /IAAA|authoriz|accountab|autentifik|faktor|2FA|least privilege|need-to-know|odtlačok|nepopierateľ/i,
    intro: 'Poradie: <b>Identification → Authentication → Authorization → Accountability</b>.',
    items: [
      { name: '1. Identification', about: 'Kto som – meno, ID, username, karta. Základ pre ďalšie kroky.' },
      { name: '2. Authentication', about: 'Dokáž, že si to ty. Vždy by sa mala používať viacfaktorová autentifikácia (MFA/2FA).',
        table: [
          ['Type 1 – Knowledge', 'niečo, čo <b>vieš</b> (heslo, PIN, vzor) – najlacnejší, najľahšie kompromitovateľný'],
          ['Type 2 – Possession', 'niečo, čo <b>máš</b> (OTP, „magické“ odkazy, aplikácia) – najpoužívanejší pri 2FA'],
          ['Type 3 – Inherence', 'niečo, čím <b>si</b> (odtlačok, sietnica, chôdza) – najdrahší, najťažšie kompromitovateľný']] },
      { name: '3. Authorization', about: 'Čo smie používateľ robiť po úspešnej autentifikácii. Riadi sa modelom kontroly prístupu.',
        notes: ['<b>Least privilege</b> – minimálna možná úroveň prístupu, „nie menej, nie viac“.', '<b>Need-to-know</b> – iba tie dáta, ktoré práve potrebuje.'] },
      { name: '4. Accountability', about: 'Auditing / accounting – sledovanie a zaznamenávanie činností: logy, audit, forenzná analýza.',
        notes: ['Zabezpečuje <b>non-repudiation (nepopierateľnosť)</b> – používateľ nemôže poprieť svoje činy.'] },
    ],
  },
  {
    id: 'ac', sec: 'BM1', title: '🚪 Modely kontroly prístupu',
    practice: /\bDAC\b|\bMAC\b|RBAC|ABAC|context-based|content-based|vlastník zdroja|armáda/i,
    intro: 'Každý model má podľa prednášky inú prioritu z CIA: <b>DAC → dostupnosť, MAC → dôvernosť, RBAC → integrita</b>.',
    items: [
      { name: 'Modely', table: [
        ['DAC – Discretionary', 'rozhoduje <b>vlastník</b> zdroja; flexibilný, menej bezpečný; oprávnenia vo Windows/Linux · <b>dostupnosť</b>'],
        ['MAC – Mandatory', '<b>centrálna autorita</b> podľa klasifikácie; armáda (Unclassified → Confidential → Secret → Top Secret); labels = objekty, clearance = subjekty · <b>dôvernosť</b>'],
        ['RBAC – Role-Based', 'práva viazané na <b>role</b> (študent, učiteľ, admin); firemné aplikácie · <b>integrita</b>'],
        ['ABAC – Attribute-Based', '<b>atribúty</b> subjektu, objektu a prostredia; flexibilnejšie než RBAC, trend (aj PBAC/CBAC)']] },
      { name: 'Context-based vs content-based', table: [
        ['Context-based', 'rozhoduje <b>kontext</b>: čas, miesto, zariadenie, sieť (IAM, Zero Trust) – prístup zo zahraničia sa zablokuje'],
        ['Content-based', 'rozhoduje <b>obsah</b>: NGFW, DLP – zákaz nahrania súboru s citlivými údajmi']] },
    ],
  },
  {
    id: 'risk', sec: 'BM1', title: '⚠️ Riziko a riadenie rizík',
    practice: /rizik|due diligence|due care|KPI|KGI|KRI|poisten|ignorovanie|risk/i,
    intro: 'Riziko = pravdepodobnosť, že <b>hrozba</b> zneužije <b>zraniteľnosť</b> a spôsobí škodu.',
    items: [
      { name: 'Vzorce', sig: 'Riziko = Hrozba × Zraniteľnosť   (aj Pravdepodobnosť × Dopad)\nCelkové riziko = Hrozba × Zraniteľnosť × Hodnota assetu\nZostatkové riziko = Celkové riziko − Opatrenia',
        notes: ['<b>Zostatkové (residual)</b> – čo ostane po opatreniach.', '<b>Sekundárne</b> – nové riziko vytvorené samotnými opatreniami.'] },
      { name: 'Kvalitatívna vs kvantitatívna analýza', table: [
        ['Kvalitatívna', 'subjektívna, nízke/stredné/vysoké, <b>riziková matica</b>; rýchla, menej presná'],
        ['Kvantitatívna', 'číselná, objektívne metriky (SLE, ALE); presná, <b>časovo náročná</b> – hlavne pre vysoké riziká']] },
      { name: 'Due Diligence a Due Care', table: [
        ['Due Diligence (DD)', '<b>zisťovanie</b> a vyhodnotenie rizík pred rozhodnutím – preventívna fáza'],
        ['Due Care (DC)', '<b>konanie</b> – zavedenie opatrení na základe DD']] },
      { name: 'Cyklus riadenia rizík (iteratívny)', notes: [
        '<b>1. Identifikácia</b> – hrozby, zraniteľnosti, dopady, scope, risk appetite → <b>risk register</b>.',
        '<b>2. Hodnotenie</b> – hodnota aktív (!), pravdepodobnosť a dopad, prioritizácia.',
        '<b>3. Reakcia a mitigácia</b> – výber opatrení (pozor na sekundárne riziko).',
        '<b>4. Monitoring a reporting</b> – kontinuálne, odhaľuje nové riziká.'] },
      { name: 'Stratégie reakcie', table: [
        ['Mitigation / reduction', 'zníženie rizika opatreniami'], ['Transference / sharing', 'prenesenie – poistenie, outsourcing'],
        ['Avoidance', 'vyhnutie sa činnosti'], ['Acceptance', 'vedomé prijatie'], ['Rejection', 'ignorovanie – neprijateľné']] },
      { name: 'Indikátory', table: [
        ['KGI', 'dosiahnutie cieľa – znížiť kliknutia na phishing o 30 %'],
        ['KPI', 'výkon opatrenia – firewall zachytí 80 % phishingu'],
        ['KRI', 'úroveň vystavenia riziku – rizikovosť 8/10']] },
    ],
  },
  {
    id: 'metr', sec: 'BM1', title: '🧮 Metriky SLE / ALE',
    practice: /SLE|ALE|AV =|oplatí/i,
    intro: 'Kvantitatívna analýza – vyskúšaj si to aj v <b>Nástrojoch</b> (kalkulačka rizika).',
    items: [
      { name: 'Vzorce', sig: 'SLE = AV × EF\nALE = SLE × ARO\nOpatrenie sa oplatí, ak TCO < ALE', table: [
        ['AV', 'Asset Value – hodnota assetu'], ['EF', 'Exposure Factor – aká časť hodnoty sa stratí'],
        ['SLE', 'Single Loss Expectancy – strata pri jednom výskyte'], ['ARO', 'Annual Rate of Occurrence – výskyty za rok'],
        ['ALE', 'Annualized Loss Expectancy – očakávaná ročná strata'], ['TCO', 'Total Cost of Ownership – ročná cena opatrenia']] },
      { name: 'Príklad – laptop zamestnanca', notes: [
        'AV = 1 200 € + 10 000 € dáta = <b>11 200 €</b>, EF = 100 % → SLE = 11 200 €.',
        'ARO = 5 laptopov ročne → ALE = 5 × 11 200 = <b>56 000 €</b>.',
        'Poistenie TCO = 50 000 € ročne &lt; ALE → <b>oplatí sa</b> (ROI).'] },
    ],
  },
  {
    id: 'ctrl', sec: 'BM1', title: '🛡️ Kategórie a typy kontrol',
    practice: /clean desk|firewall a ACL|kontrola, ktorá|kontroly…|policy/i,
    intro: 'Kontrola má <b>kategóriu</b> (ako je zavedená) a <b>typ</b> (čo robí).',
    items: [
      { name: 'Kategórie', table: [
        ['Administratívne (direktívne)', 'politiky, procedúry – password policy, clean desk policy'],
        ['Technické (logické)', 'softvér, hardvér – ACL, firewall, šifrovanie'],
        ['Fyzické', 'zámky, ploty, turnikety']] },
      { name: 'Typy', table: [
        ['Preventívne', 'zabránia incidentu'], ['Detekčné', 'odhalia incident počas neho alebo po ňom'],
        ['Korekčné', 'napravia následky'], ['Obnovovacie', 'obnovia prevádzku'],
        ['Odstrašujúce', 'odradia útočníka'], ['Kompenzačné', 'náhradné opatrenie, keď primárne nejde']] },
    ],
  },
  {
    id: 'law', sec: 'BM1', title: '⚖️ Zákony a regulácie',
    practice: /zákon|NIS2|GDPR|trestnom/i,
    intro: 'Najdôležitejšie: <b>GDPR → zákon č. 18/2018 Z. z.</b>, <b>NIS2 → zákon č. 69/2018 Z. z.</b>',
    items: [
      { name: 'Typy právnych rámcov', table: [
        ['Trestné právo', 'potrestať a odradiť páchateľa; obeť = <b>spoločnosť</b>'],
        ['Občianske právo', 'pokuty, kompenzácie; obeť = osoba, skupina, organizácia'],
        ['Správne právo', 'pravidlá vládnych organizácií (FDA, HIPAA)'],
        ['Súkromné regulácie', 'priemyselné štandardy (ISO, NIST)']] },
      { name: 'EÚ a SR', table: [
        ['GDPR', 'ochrana osobných údajov fyzických osôb → zákon č. <b>18/2018</b> Z. z.'],
        ['NIS / NIS2', 'základné a digitálne služby: riadenie rizík, hlásenie incidentov, audit, manažér KB → zákon č. <b>69/2018</b> Z. z.']],
        notes: ['Ďalšie regulácie: HIPAA, ECPA, FDA, Patriot Act, CFAA, PCI-DSS, MiCA.', 'Štandardy a normy: NIST, ISO/IEC, ITIL, DORA.'] },
    ],
  },
  // ================= BM2 =================
  {
    id: 'bk', sec: 'BM2', title: '💾 Typy záloh',
    practice: /záloh|snapshot|DR /i,
    intro: 'Zálohovanie je <b>najdôležitejší prvok DR plánu</b> a podporuje hlavne <b>dostupnosť</b>. Zálohy treba šifrovať. Vyskúšaj si <b>simulátor záloh</b> v Nástrojoch.',
    items: [
      { name: 'Full', about: 'Úplná kópia všetkých dát, každá je samostatná a nezávislá.',
        notes: ['➕ najrýchlejšia obnova, nezávislosť, jednoduchosť', '➖ pomalé zálohovanie, najviac úložiska', 'Kedy: malé objemy, kritické dáta, v kombinácii s ostatnými.'] },
      { name: 'Incremental', about: 'Zmeny od <b>poslednej zálohy</b> (full alebo incremental).',
        notes: ['➕ najmenej miesta, najrýchlejšie zálohovanie, vhodná na časté zálohy', '➖ <b>najpomalšia obnova</b> (full + všetky inkrementy), riziko zlyhania reťazca, zložitá správa', 'Kedy: obrovské objemy dát, spolu s full.'] },
      { name: 'Differential', about: 'Zmeny od <b>poslednej full</b> zálohy.',
        notes: ['➕ rýchlejšia obnova ako incremental (full + posledná differential), stabilnejšia', '➖ viac miesta ako incremental, záloha postupne rastie', 'Kedy: stredné až veľké dáta, zdravotníctvo, korporácie.'] },
      { name: 'Snapshot', about: 'Okamžitý read-only obraz stavu dát / VM v čase.',
        notes: ['Copy-on-Write (CoW): „pointre“ na pôvodné dáta, pri zmene sa ukladá iba delta.', '<b>Nie je záloha</b> – keď sa stratia pôvodné dáta, snapshot nepomôže.'] },
      { name: 'Ako vybrať typ', table: [
        ['Čas obnovy', 'full najrýchlejší · differential stredný · incremental najpomalší'],
        ['Úložisko', 'full najviac · differential stredne · incremental najmenej'],
        ['Frekvencia', 'full zriedka · differential stredne · incremental najčastejšie'],
        ['Kritickosť', 'full vysoko kritické · differential stredne · incremental menej kritické']],
        notes: ['<b>Najbežnejšie v praxi:</b> týždenná/mesačná full + denná incremental.'] },
    ],
  },
  {
    id: 'b321', sec: 'BM2', title: '🗂️ Stratégia 3-2-1 a 3-2-1-1-0',
    practice: /3-2-1|WORM|off-site|immutable/i,
    intro: '<b>3-2-1</b> je štandard zálohovania, <b>3-2-1-1-0</b> je moderný trend proti ransomvéru.',
    items: [
      { name: '3-2-1-1-0', table: [
        ['3', 'tri kópie dát – originál + 2 zálohy (produkčný server)'], ['2', 'dva rôzne typy médií (záložné HDD v budove)'],
        ['1', 'jedna kópia mimo lokality – off-site (AWS cloud)'], ['1', 'jedna <b>immutable / air-gapped</b> záloha (WORM, Azure immutable blob)'],
        ['0', 'nula chýb pri overení – kontrola integrity, test obnovy, automatizácia']],
        notes: ['<b>WORM</b> = Write Once Read Many – po zápise sa nedá zmeniť, ransomvér ju nezašifruje.'] },
    ],
  },
  // ================= KÓD =================
  {
    id: 'dso', sec: 'Kód', title: '🔁 DevSecOps, AppSec a shift-left',
    practice: /fáz|RoM|shift|box/i,
    intro: 'Bezpečnosť treba riešiť <b>od fázy Plan</b>. Oprava vo vývoji stojí stovky, v produkcii tisíce.',
    items: [
      { name: 'DevSecOps – bezpečnosť v každej fáze', table: [
        ['Plan', 'cybersecurity requirements, Threat and Risk Analysis (TRA), secure design, školenia'],
        ['Code / Build', 'SAST, secrets scanning, SCA, SBOM, container a IaC scanning, license clearance'],
        ['Test', 'DAST, API testing, fuzz testing, penetračné testy, vulnerability scanning'],
        ['Release / Deploy', 'pentest, compliance testing, container registry scanning, SBOM'],
        ['Operate / Monitor', 'incident response, forenzika, BCM, IAM, security updates, bug bounty']] },
      { name: 'AppSec a shift-left', notes: [
        'AppSec = systematické zabezpečenie aplikácie počas celého <b>SDLC</b>; ľudia + procesy + technológie, automatizácia v CI/CD.',
        '<b>Shift-left</b> = posun bezpečnosti do skorších fáz.',
        '<b>RoM 16:1</b> – 1 € v prevencii ušetrí 16 € pri incidente (Siemens Healthineers, máj 2026).'] },
      { name: 'Prístupy k testovaniu', table: [
        ['Black box', 'žiadny prístup, pohľad útočníka zvonku, neskoré fázy'],
        ['Grey box', 'čiastočný prístup, pohľad insidera'],
        ['White box', 'úplný prístup ku kódu a konfigurácii, testovanie počas vývoja']] },
    ],
  },
  {
    id: 'vuln', sec: 'Kód', title: '🏷️ CVE, CWE, CVSS, EPSS a OWASP',
    practice: /CVE|CWE|EPSS|CVSS|OWASP|ASVS/i,
    intro: 'CVE = <b>ktorá</b> zraniteľnosť, CWE = <b>aký typ</b>, CVSS = <b>aká vážna</b>, EPSS = <b>ako pravdepodobne</b> ju zneužijú.',
    items: [
      { name: 'Skratky', table: [
        ['CVE', 'jedinečný identifikátor známej zraniteľnosti, neurčuje závažnosť – CVE-2021-44228'],
        ['CWE', 'typ zraniteľnosti; jedno CWE → viac CVE – CWE-89 = SQL Injection'],
        ['CVSS', 'technická závažnosť <b>0.0 – 10.0</b>, prioritizácia'],
        ['EPSS', 'pravdepodobnosť zneužitia <b>0 – 1</b>, z reálnej aktivity']] },
      { name: 'OWASP – Open Worldwide Application Security Project', about: 'Globálna nezisková organizácia pre bezpečnosť softvéru.',
        notes: ['<b>OWASP Top 10</b>, Cheat Sheet Series, nástroje ZAP, Nettacker, Dependency-Track.',
          'Štandardy: <b>ASVS</b> (overovanie bezpečnosti), <b>SAMM</b> (zrelosť), <b>WSTG</b> (testovanie webu).',
          'Top 10:2025 (doplnené): A01 Broken Access Control · A02 Security Misconfiguration · A03 Software Supply Chain Failures · A04 Cryptographic Failures · A05 Injection · A06 Insecure Design · A07 Authentication Failures · A08 Software or Data Integrity Failures · A09 Logging &amp; Alerting Failures · A10 Mishandling of Exceptional Conditions.'] },
    ],
  },
  {
    id: 'sast', sec: 'Kód', title: '🔍 SAST – statické testovanie',
    practice: /SAST|analýz|race|grep/i,
    intro: 'SAST analyzuje <b>zdrojový kód bez spustenia</b> programu (white box). Hlavná slabina: <b>20 – 50 % false positives</b>.',
    items: [
      { name: 'Vlastnosti', notes: [
        '➕ nepotrebuje beh ani kompilovateľný kód, takmer všetky jazyky, IDE a CI integrácia, shift-left',
        '➖ veľa false positives, poloautomatický – výsledky treba analyzovať',
        'Postup: zdroj (repo, IDE, CI/CD, ZIP) → parsovanie → <b>AST</b> → scan engine + pravidlá (queries) → výsledky'] },
      { name: 'Typy analýz', table: [
        ['Sémantická', '„grep on steroids“ – heslo v komentári, PII/PHI, <code>.Deserialize()</code>'],
        ['Štrukturálna', 'secure-coding princípy jazyka – dead code, buffer overflow, memory leaks'],
        ['Control flow', 'vykonávacie cesty – race conditions, resource leaks, neinicializované premenné'],
        ['Dataflow', 'vstup → vykonanie – <b>SQL/command injection, XSS</b>'],
        ['Konfigurácia', 'Web.config, XML – chýbajúci <b>HSTS</b>, CSP, secure flag, debug, heslá v konfigurácii']] },
      { name: 'AI v SAST', table: [
        ['Generic', 'klasické nástroje, široké pravidlá, veľa FP, škálovateľný'],
        ['Custom', 'vlastné queries pre aplikáciu, ťažšie škálovateľný'],
        ['One-shot AI', 'jeden prompt, zlyháva na veľkých repozitároch'],
        ['Hybrid', 'SAST nájde výskyty, AI povie TP/FP; paralelizovateľný (OWASP Aghast)']],
        notes: ['Vždy <b>human-in-the-loop</b>.'] },
    ],
  },
  {
    id: 'sca', sec: 'Kód', title: '📦 SCA a SBOM',
    practice: /SCA|SBOM|závislost|Shai|Gartner|CycloneDX|reachability/i,
    intro: 'SCA hľadá <b>komponenty tretích strán a ich zraniteľnosti</b>. Má málo false positives, ale <b>nepokrýva vlastný kód</b>.',
    items: [
      { name: 'SCA – Software Composition Analysis', notes: [
        'Skenuje package managery, manifesty, binárky, container images a SBOM; porovnáva s NVD, CVE-MITRE, VulDB…',
        'Gartner: viac ako <b>70 %</b> aplikácií má zraniteľnosť z externých komponentov.',
        '<b>Shai-Hulud</b> – samošíriaci sa supply-chain malvér v NPM, kradol a publikoval tokeny.',
        'AI v SCA: <b>reachability</b> (volá sa zraniteľný kód?), break-safe remediácia, odporúčanie verzie.'] },
      { name: 'Závislosti', table: [
        ['Priame', 'pridá developer sám (package.json, pom.xml, .csproj)'],
        ['Tranzitívne', '„závislosti závislostí“ – príklad: 33 priamych → <b>1056 tranzitívnych</b>']] },
      { name: 'SBOM – Software Bill of Materials', about: 'Inventár komponentov aplikácie (COTS + OSS): názov, verzia, pôvod, licencia, závislosti, PURL, CPE.',
        table: [['CycloneDX', 'OWASP, zameraný na bezpečnosť, JSON/XML'], ['SPDX', 'Linux Foundation, ISO/IEC 5962, licencie, JSON/XML']] },
    ],
  },
];

const GLOSSARY = [
  ['CIA / AIC', 'Confidentiality, Integrity, Availability – dôvernosť, integrita, dostupnosť'],
  ['DAD', 'Disclosure, Alteration, Destruction – opak CIA'],
  ['IAAA', 'Identification, Authentication, Authorization, Accountability'],
  ['MFA / 2FA', 'viacfaktorová autentifikácia'],
  ['DAC', 'Discretionary Access Control – rozhoduje vlastník'],
  ['MAC', 'Mandatory Access Control – centrálna autorita, klasifikácia'],
  ['RBAC', 'Role-Based Access Control – podľa rolí'],
  ['ABAC', 'Attribute-Based Access Control – podľa atribútov'],
  ['DLP', 'Data Loss Prevention'],
  ['NGFW', 'Next-Generation Firewall'],
  ['DD / DC', 'Due Diligence (zisťovanie) / Due Care (konanie)'],
  ['AV', 'Asset Value – hodnota assetu'],
  ['EF', 'Exposure Factor – podiel straty'],
  ['SLE', 'Single Loss Expectancy = AV × EF'],
  ['ARO', 'Annual Rate of Occurrence – výskyty za rok'],
  ['ALE', 'Annualized Loss Expectancy = SLE × ARO'],
  ['TCO', 'Total Cost of Ownership – ročná cena opatrenia'],
  ['KGI / KPI / KRI', 'Key Goal / Performance / Risk Indicator'],
  ['GDPR', 'ochrana osobných údajov – zákon 18/2018 Z. z.'],
  ['NIS2', 'kybernetická bezpečnosť – zákon 69/2018 Z. z.'],
  ['DR', 'Disaster Recovery'],
  ['CoW', 'Copy-on-Write (snapshot)'],
  ['WORM', 'Write Once Read Many – nemenná záloha'],
  ['SDLC', 'Software Development Lifecycle'],
  ['DevSecOps', 'bezpečnosť v každej fáze vývoja a prevádzky'],
  ['Shift-left', 'riešiť bezpečnosť čo najskôr'],
  ['RoM', 'Return on Mitigation – 16:1'],
  ['TRA', 'Threat and Risk Analysis'],
  ['SAST', 'Static Application Security Testing – zdrojový kód'],
  ['DAST', 'Dynamic Application Security Testing – bežiaca aplikácia'],
  ['SCA', 'Software Composition Analysis – 3rd party komponenty'],
  ['SBOM', 'Software Bill of Materials – inventár komponentov'],
  ['AST', 'Abstract Syntax Tree'],
  ['FP / TP', 'False / True Positive'],
  ['CVE', 'identifikátor konkrétnej zraniteľnosti'],
  ['CWE', 'typ (kategória) zraniteľnosti'],
  ['CVSS', 'skóre závažnosti 0–10'],
  ['EPSS', 'pravdepodobnosť zneužitia 0–1'],
  ['OWASP', 'Open Worldwide Application Security Project'],
  ['ASVS', 'Application Security Verification Standard'],
  ['SAMM', 'Software Assurance Maturity Model'],
  ['WSTG', 'Web Security Testing Guide'],
  ['CycloneDX', 'SBOM štandard od OWASP'],
  ['SPDX', 'SBOM štandard Linux Foundation, ISO/IEC 5962'],
  ['PII / PHI', 'osobné / zdravotné údaje'],
  ['HSTS', 'HTTP Strict Transport Security'],
  ['CSP', 'Content Security Policy'],
  ['IaC', 'Infrastructure as Code'],
  ['BCM', 'Business Continuity Management'],
  ['IAM', 'Identity & Access Management'],
];
