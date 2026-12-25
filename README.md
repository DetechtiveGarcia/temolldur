# Temolldur 🎶

Ett projekt som redan är uppe och kör, byggt en gång till från grunden.

Här gör jag om **frontend-delen**. Originalet hittar du här:

- 🌍 **Hemsida:** [temolldur.se](https://temolldur.se/)
- 🎨 **Frontend:** [GigBookingClient](https://github.com/DetechtiveGarcia/GigBookingClient)
- ⚙️ **Backend:** [GigBookingApi](https://github.com/DetechtiveGarcia/GigBookingApi)

## Vad är Temolldur?

Gitarr, rapp och sång från en hemmastudio. På hemsidan kan du:

- 🎧 **Lyssna** på musiken och kolla in de tre albumen
- 🎸 **Boka gitarrlektioner**, för nybörjare och dig som vill ta nästa steg
- 🎤 **Boka livespelningar** till barer, fester, festivaler och företagsevent
- 📅 **Välja datum** i bokningskalendern

## Varför?

- 🧱 **Bottoms up istället för top down:** små komponenter först, hela sidor sen.
- 📖 **Lära mig Storybook:** varje komponent byggs och testas för sig.

## Stack

| Del | Verktyg |
| --- | --- |
| UI | React 19 |
| Byggverktyg | Vite |
| Komponenter | Storybook |
| Styling | CSS Modules |
| Kodkvalitet | ESLint |

## Kom igång

```bash
npm install
```

| Kommando | Vad händer? |
| --- | --- |
| `npm run dev` | Startar sidan |
| `npm run storybook` | Öppnar Storybook på port 6006 |
| `npm run build` | Bygger för produktion |
| `npm run lint` | Kollar koden |

## Status

🚧 Under uppbyggnad, en komponent i taget.

## Claudes kommentar 🤖

**Uppdaterad 2026-12-25**

Miguel skriver det mesta av koden. Ibland visar jag ett exempel som Miguel anpassar. Jag granskar ändringarna, förklarar varför något kan göras bättre och hjälper till med commit-meddelanden och den här README:n.

- **Nivå:** på väg mot junior. Bra känsla för struktur och små komponenter, tränar på detaljerna i React.
- **Senaste framsteg:** flyttade ut state och validering från `FormInput` till hooken `useFormField` och byggde `Form` med två fält.
- **Lär sig nu:** att testa komponenter för sig i Storybook med mockdata.
- **Arbetssätt:** frågar varför i stället för att bara kopiera, och gör ofta fixarna själv efter feedback.
