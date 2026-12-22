# Mini Brand Check

Een kleine versie van een merkplatform, gemaakt als testopdracht voor een stage bij ACT. Het verzonnen merk is koffiebar **Eerste Bak**. De merkregels staan op een webpagina en zijn via een MCP-server te gebruiken door AI-assistenten.

## Project starten

Je hebt Node.js 22.13 of nieuwer nodig.

1. Installeer de pakketten:

   ```bash
   npm install
   ```

2. Maak je eigen instellingenbestand:

   ```bash
   cp .env.example .env.local
   ```

3. Maak een token en zet het in `.env.local` achter `MCP_TOKEN=`:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

4. Start het project en open http://localhost:3000:

   ```bash
   npm run dev
   ```

De tests draai je met `npm test`.

## MCP-server koppelen

Laat het project draaien en voer dit uit in de projectmap. Vervang `<token>` door het token uit `.env.local`.

```bash
claude mcp add --transport http eerste-bak http://localhost:3000/api/mcp --header "Authorization: Bearer <token>"
```

Start daarna `claude` in dezelfde map.

| Tool | Wat hij doet |
|---|---|
| `brand_get` | Geeft het merk terug: naam, kleuren, lettertypes en verboden woorden |
| `contrast_check` | Berekent het contrast tussen twee kleuren en zegt of dat AA en AAA haalt |
| `brand_check_text` | Zoekt in een tekst naar woorden die het merk niet wil gebruiken |

## Screenshot

Het antwoord van Claude Code op de vraag "Welke merkkleuren kan ik als tekst op wit gebruiken?":

![Claude Code gebruikt de MCP-server en toont per merkkleur het contrast op wit](docs/screenshot.png)

## Bonus

- Tests voor onder andere de contrastfunctie, de MCP-server en de contrastcheck op de pagina.
- Een bearer token uit een environment variable beveiligt `/api/mcp`.
- De tool `brand_check_text` gebruikt de verboden woorden uit `brand.json`.

## Hoe het werkt

Er zijn een aantal onderdelen:

1. **brand.json**

   Je kan dit zien als een receptenboek.
   Hier staan alle merkregels in: naam, kleuren, lettertypes en verboden woorden. Het doet niks, dit is alleen maar data.

2. **contrast.ts**

   In principe kan je dit zien als een rekenmachine, je geeft 2 kleuren en het geeft een cijfer van 1 tot 21. Vanaf 4,5 is normale tekst goed, vanaf 3 grote tekst.

   Het cijfer schrijf je als een verhouding, bijvoorbeeld 16,67:1. De : betekent "staat tot". 1:1 is geen verschil en 21:1 is zwart op wit. Dus hoe hoger, hoe beter leesbaar.

   AA en AAA komen uit WCAG, dat zijn regels voor hoe toegankelijk een website is. In principe kan je AA zien als een voldoende, en AAA is extra streng.

   | | Normale tekst | Grote tekst |
   |---|---|---|
   | AA | 4,5:1 | 3:1 |
   | AAA | 7:1 | 4,5:1 |

3. **page.tsx**

   Dit is de pagina voor mensen. Hij leest brand.json en laat de kleuren en lettertypes zien. Onderaan kan je 2 kleuren kiezen en zie je meteen of ze AA en AAA halen.

4. **/api/mcp**

   Dit is de ingang voor AI. MCP is een afspraak over hoe een AI en een server met elkaar praten. De AI kan hier 3 tools gebruiken, die staan in server.ts. Je hebt wel een token nodig, anders kom je er niet in. 

   Voor MCP gebruik ik een bibliotheek, de officiële MCP-SDK. SDK staat voor Software Development Kit, een soort gereedschapskist voor programmeurs. Dat is code die al gemaakt is door de makers van MCP. De SDK regelt het praten met de AI, ik hoef alleen te zeggen welke tools er zijn en wat ze doen. Dat gaat zo:

   1. In server.ts geef ik elke tool een naam, een uitleg en wat je moet invullen.
   2. De AI vraagt eerst welke tools er zijn en leest de uitleg. Zo weet hij welke hij nodig heeft.
   3. De AI roept een tool aan, bijvoorbeeld `contrast_check` met Karamel en Wit.
   4. route.ts checkt het token en geeft de vraag door aan de SDK.
   5. De SDK checkt met zod of alles goed is ingevuld. Zod is een bibliotheek die invoer controleert. Daarna start mijn code.
   6. Mijn code rekent het uit en de SDK stuurt het antwoord terug naar de AI.

Als je aan Claude vraagt welke kleuren je op wit kan gebruiken, haalt hij eerst de kleuren op met `brand_get`. Daarna checkt hij de kleuren met `contrast_check`. Claude hoeft dus niet te gokken, mijn code rekent het uit.

De pagina en de MCP-server gebruiken allebei brand.json en contrast.ts. Als ik een kleur verander, klopt het dus meteen op allebei de plekken.

### Server en browser

Bijna alles draait op de server: brand.json inlezen, de pagina maken en de MCP-server. Het token blijft ook op de server, dus een bezoeker kan dat niet zien.

Alleen de contrastcheck draait in de browser, want die moet meteen reageren als je een andere kleur kiest. Daarom staat er `"use client"` bovenaan in contrast-checker.tsx.

## Mijn keuzes

Ik heb dit project in stappen gemaakt met Claude Code. Hij heeft ook geholpen met deze README.

- Ik heb gekozen voor een koffiebar, met warme en rustige kleuren.
- Voor de contrastcheck heb ik gekozen voor keuzelijsten. Dat is simpel en iedereen weet hoe het werkt.
- Ik heb de officiële MCP-SDK gebruikt, omdat ik wilde snappen wat er gebeurt.
- De tools voor de AI zijn in het Nederlands, net als het merk en de pagina.
- Als de AI een kleur invult die niet bestaat, krijgt hij te zien welke kleuren wel kunnen. Dan kan hij het zelf opnieuw proberen.
- Ik heb AAA ook op de pagina gezet. Dat hoefde niet, maar ik miste het zelf.
- De uitslag heeft labels met een vinkje of kruisje, zodat je meteen ziet of iets voldoet.

## Wat ik lastig vond

- Ik wist eerst niet wat het verschil was tussen de 2 bibliotheken voor MCP, en waarom je er een nodig hebt.
- De regels voor contrast waren nieuw voor mij. Ik moest uitzoeken wat AA en AAA zijn en waarom er :1 achter het cijfer staat.

## Met meer tijd

- Bij de contrastcheck uitleggen wat het cijfer en AA betekenen, want niet iedereen weet dat.
- Verboden woorden slimmer zoeken. Nu vindt hij "goedkoop" wel, maar "goedkoopste" niet.
- De tests automatisch laten draaien bij elke push naar GitHub.
- Meerdere merken toevoegen in plaats van 1.
