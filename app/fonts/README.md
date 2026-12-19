# Fontovi sajta

Svi fontovi su pod licencom SIL Open Font License 1.1. Pune licence su pored fontova, preuzete
bez izmene 2026-12-05:

- `Fraunces-OFL.txt` (github.com/undercasetype/Fraunces), za `fraunces-500-*.woff2`
- `IBM-Plex-LICENSE.txt` (github.com/IBM/plex), za `duck-sans-*.woff2`
- `Gabarito-OFL.txt` (github.com/naipefoundry/gabarito), za `gabarito-*.woff2`, preuzeta
  2026-12-18 iz npm paketa `@fontsource-variable/gabarito` 5.3.1. Jedini font sajta od
  2026-12-19 (components/zum/font.ts). Fraunces i Duck Sans se više ne učitavaju.

## Izmene (2026-12-05)

Polazni fajlovi su podskupovi koje Google Fonts servira (Fraunces 500 i IBM Plex Sans,
promenljiva težina 400 do 600), kako ih je ranije preuzimao `next/font/google`.

- `*-latin.woff2`: latinični podskup, sadržaj glifova neizmenjen.
- `*-sr-latin.woff2`: iz latin-ext podskupa zadržana su samo slova Ć ć Č č Đ đ Š š Ž ž.
- `duck-sans-sr-cirilica.woff2`: iz ćiriličnog podskupa zadržano je samo srpsko pismo
  (60 slova). Ne učitava se unapred.
- U svim fajlovima dodata je napomena o licenci (name ID 13 i 14).

IBM Plex ima rezervisano ime fonta „Plex“. Po OFL FAQ (verzija 1.1-update8, pitanje 2.6 i 2.8)
isečena kopija je izmenjena verzija i ne sme da nosi to ime, pa su isečeni Plex fajlovi
preimenovani u „Duck Sans“ (i u fajlu i u CSS-u). Copyright napomena je zadržana. Fraunces
nema rezervisano ime.

Ako sajt dobije tekst sa slovima van ovih skupova, ta slova se prikazuju sistemskim fontom.
Tada fajl treba ponovo iseći iz punog fonta, sa novim slovima.

`gabarito-latin.woff2` je latinični podskup bez izmene, a `gabarito-sr-latin.woff2` nosi samo
slova Ć ć Č č Đ đ Š š Ž ž. Gabarito nema rezervisano ime.
