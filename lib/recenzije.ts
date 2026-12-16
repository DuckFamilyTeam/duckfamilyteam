/**
 * Ocena i recenzije sa Google Business profila, unete ručno.
 *
 * Do 2026-12-16 su se povlačile preko Places API-ja. Vlasnik je od toga odustao, jer
 * Google za API traži nalog za naplatu. Pravila za ručni unos:
 * - tekst recenzije je doslovan, i kad ima grešku u kucanju; ništa se ne skraćuje;
 * - ulaze samo recenzije pravih klijenata (ne rodbina ni saradnici);
 * - ocena i broj se prepisuju sa profila zajedno sa datumom `stanje`. Kad se na profilu
 *   promene, menjaju se ovde sva tri polja;
 * - bez `AggregateRating` i `Review` markupa.
 */

export const googleOcena = {
  ocena: 5.0,
  broj: 13,
  stanje: '16. decembra 2026.',
}

export type Recenzija = { autor: string; usluga: string; tekst: string }

export const recenzije: Recenzija[] = [
  {
    autor: 'Aleksandar Savic',
    usluga: 'Izrada sajta',
    tekst:
      'Izrada sajta u Beogradu nikad nije bila lakša i kvalitetnija. Hvala Nikoli što mi je izradio sajt koji je moderan, brz i koji ima sjajne performanse. Saradjivaćemo u budućnosti sigurno. Preporuka za Duck Family Team.',
  },
  {
    autor: 'Jugoslava Stojanovic',
    usluga: 'Obuka za AI',
    tekst:
      'Sjajna saradnja. Nikola me je naučio da na pametan i bezbedan način, koristim veštačku inteligenciju u svakodnevnom životu i poslu, a da pritom izvučem maksimum iz odgovra. Sad konačno znam šta je prompt i kako postaviti pametno pitanje i dobiti pametan i tačan odgovor. Preporuka za DuckFamilyTeam.',
  },
  {
    autor: 'Nenad Stojanovic',
    usluga: 'Google Ads',
    tekst:
      'Ja sam majstor i radim fasade i struju. Nikola mi je pomogao preko Google Ads reklama, da dobijem više posla.',
  },
  {
    autor: 'Dragan Kevkic',
    usluga: 'Google Ads',
    tekst:
      'Izuzetno pozitivno iskustvo sa ovim profesionalnim i simpatičnim parom i njihovom firmom. Njihova stručnost u Google ads optimizaciji je na vrhunskom nivou, od samog početka pokazali su profesionalnost, posvećenost i razumevanje potreba. Zahvaljujući pažljivo osmišljenim kampanjama i optimizaciji, biznis postaje znatno vidljiviji u Google pretragama, privlači više potencijalnih kupaca i ostvaruje značajan rast prodaje i prihoda.\n\nPosebno bih istakao njihovu transparentnu komunikaciju, redovne izveštaje i spremnost da pronađu najbolje rešenje za svaki budžet!\nJasno je da im je cilj dugoročni uspeh njihovih klijenata.\nSvaka preporuka.',
  },
]
