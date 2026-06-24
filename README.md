# Grunnstoffkode

En liten statisk webapp for å lage rebus- og escape-room-koder med periodesystemet.

Appen oversetter tekst til grunnstoffsymboler, viser dem som kvadratiske periodesystem-fliser med norsk grunnstoffnavn, og lager atomnummerkode som kan kopieres. Gyldige ord segmenteres som en kombinasjon av ett- og tobokstavs grunnstoffsymboler. Appen foretrekker enkeltbokstavsymboler når det er mulig, slik at `Kos` blir `K O S` og atomnummerkoden `19,8,16`.

## Bruk

Åpne `index.html` direkte i nettleseren, eller kjør en enkel lokal server:

```bash
python3 -m http.server 8000
```

Gå deretter til `http://localhost:8000`.

## Funksjoner

- skriver tekst som periodesystem-fliser
- viser tydelig feilmelding når teksten ikke kan kodes
- har norsk og engelsk ordvelger med bare ord som faktisk kan kodes
- kopierer tekstversjon med symboler og atomnummer
- laster ned resultatet som PNG
- fungerer uten byggesteg eller tredjepartsavhengigheter
