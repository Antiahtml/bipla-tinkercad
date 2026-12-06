# ✈️ Biplà amb Tinkercad

Guia pas a pas, amb captures de pantalla de Tinkercad, perquè l'alumnat aprengui a fer servir **Tinkercad** de manera autònoma
dissenyant un **biplà planador** que després s'imprimeix en 3D. Al final, cada alumne dissenya el seu propi avió per a una
**competició de vol**.

Pensat per a **STEM de 1r d'ESO** i **Tecnologia de 2n d'ESO**.

👉 **Obre la guia:** https://antiahtml.github.io/bipla-tinkercad/

## Què hi ha al repositori

| Fitxer / carpeta | Contingut |
|---|---|
| `index.html` | La guia interactiva (web). L'alumnat avança amb els botons *Anterior / Següent*. |
| `js/passos.js` | **Tot el text de la guia.** Per canviar o afegir passos, només cal editar aquest fitxer. |
| `js/visor.js` | Visor 3D de l'avió muntat (three.js). |
| `img/` | Captures de pantalla de Tinkercad (interfície en castellà). |
| `models/` | STL de referència exportats de Tinkercad seguint la guia (peça 1: cos · peça 2: ala de dalt). |
| `fitxa-competicio.html` | Fitxa imprimible per apuntar els resultats de la competició. |

## El biplà

Un planador de dues peces amb una **pell de 0,2 mm** (una sola capa d'impressió) reforçada amb **nervis d'1 mm**.
S'imprimeix **sense suports** i després es munta encaixant l'ala de dalt a la de baix.

| Peça | Mides (mm) | Què té |
|---|---|---|
| Peça 1: cos | 203 × 171,3 × 6 | Ala de baix (180 mm) i cua (203 mm) en forma d'hexàgon, llarguers en V amb osques de plegat, nervis, fuselatge amb falca, morro en forma de pala, ranures dels muntants i del timó, túnel per a la cabana. |
| Peça 2: ala de dalt | 180 × 37,6 × 24,8 | Ala igual que la de baix amb llarguer en V, nervis, 8 tirants diagonals, 2 muntants en N i cabana central en V. |

- Pes: uns **12 g** de PLA (8,5 g + 3,8 g, calculat a partir del volum dels STL).
- Les puntes de l'ala es dobleguen per les osques (diedre) i les de la cua, cap amunt, fan de derives.
- Centre de gravetat: a uns **12 mm** de la vora d'atac (≈ 1/3 de la corda). S'ajusta amb plastilina al morro.

### Què aprèn l'alumnat a Tinkercad

Configurar el pla de treball i la quadrícula · posicionar amb la **Regla** · escriure mides al panell i sobre el pla ·
**Polígon**, **Cuña**, **Cilindro**, **Techo** · **forats** (*Hueco*) i **grups** per retallar · girar i inclinar formes amb un angle exacte ·
**Duplicar** (i el seu parany: *duplicar y repetir*) · copiar i enganxar · **Reflejar** · amagar formes · **Exportar** en STL.

## Per al professorat

1. **Classe de Tinkercad.** Crea una classe a Tinkercad i dona el codi a l'alumnat (pas *Entra a Tinkercad*).
2. **Idioma.** Tinkercad no té català: la guia demana a l'alumnat que posi la interfície en **castellà** (així coincideix amb les captures).
3. **Mètode.** Totes les posicions es mesuren amb la **Regla** posada a la cantonada de davant a l'esquerra d'un pla de 300 × 300 mm.
   Si una peça surt desplaçada, gairebé sempre és perquè la regla s'ha mogut.
4. **Impressió.** PLA, **capa de 0,2 mm (també la primera)**, sense suports ni vora. Cal una impressora d'almenys **210 mm** d'ample.
   La primera capa ho és tot: base neta i ben anivellada.
5. **Proposta de temporització:**
   - Sessió 1: Comencem, prepara l'espai i peça 1 fins a *Les ranures*.
   - Sessió 2: Resta de la peça 1 i peça 2 fins a *Retalla l'ala*.
   - Sessió 3: Muntants, cabana i exportar. (Impressió entre sessions.)
   - Sessió 4: Muntatge, centre de gravetat i proves de vol.
   - Sessions 5–7: Repte, cada alumne dissenya el seu avió.
   - Sessió 8: Competició (vegeu `fitxa-competicio.html`).
6. **Diferenciació per a 2n d'ESO (Tecnologia):** calcular la superfície alar, el pes a partir del volum (densitat del PLA 1,24 g/cm³)
   i la posició del centre de gravetat; justificar les decisions de disseny en una memòria.

## Editar la guia

- Els textos són a `js/passos.js`. Cada pas té un `titol`, un `text` i, opcionalment, una captura (`img`) amb
  rectangles vermells (`marques`, en percentatges de la imatge).
- Per veure-la en local cal un servidor (pel visor 3D): `python3 -m http.server` dins la carpeta i obre `http://localhost:8000`.

## Crèdits i llicència

- El biplà reprodueix el model *Flying Biplane* publicat a MakerWorld, reconstruït pas a pas amb formes bàsiques de Tinkercad.
  Aquest repositori no inclou els fitxers originals.
- Tinkercad és una marca d'Autodesk. Les captures de pantalla s'utilitzen amb finalitat educativa.
- Textos i captures de la guia: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.ca) (vegeu `LICENSE.md`).
