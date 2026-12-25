# Calendar Studio – nástěnný kalendář

Editor pro sestavení vlastního měsíčního nebo týdenního nástěnného kalendáře v češtině či americké angličtině. Funguje v prohlížeči, podporuje fotografie z URL, souborů, iframe a schránky, ukládání projektu v prohlížeči, export/import JSON a tisk/export celého kalendáře do PDF.

## Nastavení

- **Kalendář**: libovolný rok 1900–2100, měsíční nebo týdenní zobrazení, běžné rozměry a orientace.
- **Jazyk**: Čeština (týden od pondělí) / English (US) (týden od neděle). Změní se názvy dnů a měsíců, formát dat i návaznost týdnů.
- **Rozložení stránky a fotografií**: šest stylů a adaptivní varianty Fotokoláže. Šest původních variant (jedna velká, velká vlevo nebo vpravo, panorama nahoře nebo dole, dvě panoramata) zůstává beze změny. Původní varianty zůstávají podporované v uložených projektech. Nově editor doporučuje adaptivní koláže pro 2–4 fotografie podle aktuálního formátu: každá doporučená koláž obsahuje nejméně jeden rámeček 4 : 3 (u starších šablon velmi blízko 4 : 3), ostatní se blíží 3 : 4, 4 : 3, 16 : 9 nebo 9 : 16. Pokud v původní výšce fotoplochy vhodná kombinace neexistuje, nabídne se označená upravená výška fotočásti. Starší uložené rozložení se neztrácí ani tehdy, když už nepatří mezi doporučené. Koláž vždy vyplní celou určenou plochu fotografií; jen mezi snímky zůstávají úzké mezery. Poměry rámečků se přizpůsobí ploše a nemusejí být přesně 4 : 3 nebo 3 : 4. Fotografie se nedeformují, používají dosavadní nastavení ořezu nebo zobrazení celé fotografie. Poměry šířky k výšce se počítají pro každý rámeček podle formátu a orientace stránky a zobrazují se přehledně jako 4 : 3, 16 : 9 apod. Značka ≈ označuje, že se rámeček běžnému poměru blíží, nikoli změnu jeho rozměrů nebo ořezu.
- **Vlastní rozložení pro každou stránku**: ve výchozím stavu platí společné rozložení. Po zaškrtnutí lze měnit právě vybranou stránku; ostatní zdědí společný výchozí styl. Vlastní nastavení a dočasně skryté fotografie zůstávají uložené v projektu. Rozložení se respektují i při exportu do PDF, poměry stran v PDF nejsou.
- **Prohodit měsíce**: vedle výběru měsíce. Vymění všechny fotky (i dočasně skryté), jejich ořezy, popisky a vlastní rozložení mezi dvěma měsíci. Data, poznámky a společný styl se nepřesouvají.
- **Samostatný vzhled tabulky**: pět stylů, čtyři fonty, velikost písma, hustota mřížky a barvy. Obě nastavení lze kombinovat nezávisle.
- **Jména a svátky**: samostatná zatržítka pro české jmeniny, americká jména, české svátky, katolické svátky (včetně Dušiček), americké federální svátky a významné dny obou zemí. Jmeniny jsou před svátky a významnými dny. Všechny zapnuté popisky zůstanou viditelné v náhledu i PDF. Delší názvy se podle místa zalomí nebo smysluplně zkrátí; ve stísněných políčkách se svátky a významné dny zmenší nebo zalomí pod jmény; čísla a první řádky jmen zůstanou zarovnané. Po kliknutí na den se zobrazí celé názvy. Náhradní dny se zobrazují pouze při zapnutí amerických federálních svátků.
- **Export PDF**: otevřít tisk a vybrat „Uložit jako PDF“, zapnout tisk grafiky na pozadí a dodržet měřítko 100 %; možné pro jednu stránku i celý rok. Pro sdílení lze zvolit **Malé PDF na sdílení**: tiskne stejný formát s ostrým textem, ale dočasně zmenší fotografie přibližně na 105 DPI. Velikost záleží na fotkách; některé cizí obrázky a vložené stránky kvůli nastavení zdroje zůstávají beze změny. Projekt ani tiskový export se nemění.

## Důležité upřesnění k USA jménům

V USA neexistuje jednotný oficiální jmenný kalendář. Americká jména jsou proto **neoficiální inspirativní návrhy** pro jednotlivé dny, nikoliv skutečné federální či národní jmeniny.

## Zdroje

- České jmeniny: [czechdatasets](https://czechdatasets.com/otevrena-data/jmeniny) (z dat Wikipedie, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). U některých vydavatelů se data jmenin mohou drobně lišit.
- Česká státní sváteční data: [zákon č. 245/2000 Sb.](https://e-sbirka.gov.cz/eli/cz/sb/2000/245); vybrané tradiční a významné dny.
- Katolické dny: [Liturgie.cz](https://www.liturgie.cz/temata/liturgicky-cas/liturgicky-rok), [Česká biskupská konference (Všech svatých a Dušičky)](https://www.cirkev.cz/vzpominka-na-vsechny-verne-zemrele-den-modlitby-a-nadeje_77358). Jde o výběr, ne kompletní liturgický kalendář.
- Americké federální svátky: [U.S. Office of Personnel Management](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/). Vybrané americké kulturní a významné dny nejsou automaticky dny pracovního volna.

## Spuštění

Aplikace: [https://berniocal.github.io/calendar/](https://berniocal.github.io/calendar/) (po aktivaci GitHub Pages v repozitáři).

GitHub Pages zapneš v **Settings → Pages → Deploy from a branch → main → /(root)**. Soubor `index.html` načítá `calendar-features.js`, `calendar-features.css`, `calendar-collages.js`, `calendar-preview-pdf.js` a `data/cz-names.js`; při přesouvání projektu musí zůstat všechny vedle sebe v uvedených cestách.

Vložené obrázky a vlastní poznámky se ukládají lokálně do prohlížeče. Pro přenos mezi zařízeními použij JSON export/import.
