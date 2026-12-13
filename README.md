# BZM TestLab

**BZM TestLab** je jednoduchá webová aplikácia na precvičovanie na zápočet a skúšku z predmetu **Bezpečnostný manažment (BZM)**.

🌐 **Webová verzia:** https://davidbabjarcik.github.io/bzm-testlab/
(história testov a zlé otázky sa ukladajú v prehliadači)

Je to sesterská aplikácia ku [Genči OS TestLab](https://github.com/davidbabjarcik/genci-os-testlab) a [DM TestLab](https://github.com/davidbabjarcik/dm-testlab).

## Témy

- 🔐 **BM1** – CIA a DAD triáda, IAAA, autentifikácia, modely kontroly prístupu (DAC, MAC, RBAC, ABAC), riziko a jeho riadenie, SLE/ALE, kategórie kontrol, GDPR a NIS2
- 💾 **BM2** – zálohovanie: full, incremental, differential, snapshot, stratégia 3-2-1 a 3-2-1-1-0
- 🧑‍💻 **Bezpečnosť od prvého riadku kódu** – DevSecOps, AppSec, shift-left, CVE/CWE/CVSS/EPSS, OWASP, SAST, SCA, SBOM

- 🎓 **Skúška** – 50 otvorených otázok (21 kapitol) s vypracovanými odpoveďami ako kartičky a ťahák, plus 50 testových otázok. Odpovede vypracovala AI; hlavný zdroj (Makatura, I.: Základy bezpečnostných opatrení, 2024) s nimi nebol porovnaný, preto si ich over.

## Funkcie

- 🎯 Test s výberom zo štyroch odpovedí (10 / 20 / 30 / všetky otázky), výber témy
- ✅ Hneď po odpovedi vidíš, či je správna, aj s krátkym vysvetlením
- ❌ Zlé otázky sa ukladajú – z nich sa dá spustiť samostatný test
- 🃏 Kartičky s otvorenými otázkami (odkryješ odpoveď a povieš, či si vedel)
- 📘 **Učenie** (ako v Genči OS TestLab):
  - 📋 **Ťahák** po prednáškach – rozbaľovacie témy, najčastejšie chytáky a pri každej téme tlačidlo **Precvičiť túto tému**
  - 🧰 **Nástroje** – kalkulačka rizika (SLE, ALE, oplatí sa opatrenie?) a simulátor záloh (full / incremental / differential: čo treba na obnovu a koľko miesta zaberú)
  - ⚡ **Bleskovky** – kartičky po prednáškach s pokrokom „viem“, opakovanie len neznámych a rýchla bleskovka z 10 otázok
  - 🔤 **Skratky** – vyhľadávanie v skratkách (ALE, SAST, WORM…)
  - 📄 celý študijný materiál na jednej stránke (aj na tlač)
- 📈 História testov, svetlá aj tmavá téma, ovládanie klávesmi 1–4 a Enter

## Spustenie

Stačí otvoriť `public/index.html` v prehliadači, nič netreba inštalovať.
Pri každom pushi do `main` sa priečinok `public/` nasadí na GitHub Pages (vetva `gh-pages`).

## Zdroj

Otázky a materiál sú zhrnutím prednášok BZM a slúžia výhradne na študijné účely.
Otázky s výberom odpovede a ťahák boli vytvorené s pomocou AI; obsah slajdov, ktoré boli iba obrázky (OWASP Top 10, DAD triáda), je doplnený a označený.
