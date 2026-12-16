/**
 * Jedan izvor istine za FAQ na početnoj strani.
 *
 * FAQPage markup je uklonjen 2026-11-27 (odluka vlasnika): Google ga od maja 2026
 * ne prikazuje kao rich result (`znanje/08`). Pitanja ostaju vidljiva na stranici.
 */

import {
  sajtCenaMin,
  sajtCenaMax,
  sajtRok,
  odrzavanjeCenaMin,
  odrzavanjeCenaMax,
  formatBroj,
  gbpOsnovnaCena,
  gbpPostavkaCena,
  adsVodjenjeCena,
} from '@/lib/cenaPodaci'

export type Faq = { question: string; answer: string }

export const homeFaqs: Faq[] = [
  {
    question: 'Zašto Google Ads umesto društvenih mreža?',
    answer:
      'Na Google-u se oglas prikazuje onome ko u tom trenutku traži uslugu. Na društvenim mrežama oglas prekida nekoga ko je došao zbog nečeg drugog. Za hitne usluge, kao što je mobilni vulkanizer, zato prvo biramo Google.',
  },
  {
    question: 'Da li se bavite i SEO-om?',
    answer:
      'Osnovna SEO optimizacija (meta podaci, struktura stranica, brzina učitavanja) ugrađena je u svaku izradu sajta i u vođenje Google Business profila, bez posebne naplate. Napredni i lokalni SEO ulazi u Pro paket izrade sajta.',
  },
  {
    question: 'Da li AI pregledi (AI Overviews) menjaju način na koji se rangirate?',
    answer:
      'Menjaju izgled rezultata, jer deo pretraga dobije odgovor iznad linkova. Google piše da za pojavljivanje u AI pregledima ne treba posebna optimizacija, nego isti SEO kao i inače. Zato pazimo da sajt i profil nose iste, tačne podatke o firmi.',
  },
  {
    question: 'Koliko košta vaša usluga?',
    answer:
      `Vođenje Google Ads kampanja je ${adsVodjenjeCena} evra mesečno. Google Business profil je ${gbpPostavkaCena} evra jednokratno za postavljanje i verifikaciju, pa ${gbpOsnovnaCena} evra mesečno za vođenje. Izrada sajta je od ${sajtCenaMin} do ${formatBroj(sajtCenaMax)} evra, zavisno od paketa, sa rokom od ${sajtRok}. Održavanje sajta je ${odrzavanjeCenaMin} ili ${odrzavanjeCenaMax} evra mesečno. Svaku uslugu uzimate posebno, a besplatna konsultacija ne obavezuje ni na šta.`,
  },
  {
    question: 'Radite li sa manjim biznisima?',
    answer:
      'Da. Među našim klijentima su male lokalne firme: mobilni vulkanizer, servis bele tehnike, kozmetički salon, salon za nokte i tepih servis.',
  },
  // „Koliko dugo traje izrada sajta?" i „Već imam sajt..." uklonjeni sa početne 2026-11-29
  // (P4-4, N-023): ista pitanja postoje na /usluge/izrada-sajtova.
  {
    question: 'Da li se vezujem ugovorom?',
    answer:
      'Ne. Ugovora nema, pa nema ni otkaznog roka. Ako niste zadovoljni, saradnja se završava kad to kažete.',
  },
  {
    question: 'Da li garantujete prvo mesto na Google-u?',
    answer:
      'Ne. Google piše da niko ne može da garantuje prvo mesto u pretrazi, a mesto oglasa zavisi od aukcije. Garantujemo da ćete svakog meseca dobiti izveštaj sa brojkama.',
  },
]
