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
| `img/` | Captures de pantalla de Tinkercad (interfície en castellà). |
| `models/` | STL de referència del biplà (peça 1: cos · peça 2: ala de dalt). |
| `tools/genera_stl.py` | Script que genera els STL de referència amb les mateixes mides que la guia. |
| `fitxa-competicio.html` | Fitxa imprimible per apuntar els resultats de la competició. |

## El biplà

Un planador de dues peces fet només amb **cubs** de Tinkercad (totes les mides s'escriuen al panell de propietats), pensat perquè s'imprimeixi
**sense suports** i voli bé:

| Peça | Forma | Mides (mm) |
|---|---|---|
| Ala de baix i ala de dalt | Cub | 180 × 36 × 0,6 |
| Fuselatge | Cub | 4 × 145 × 3 |
| Morro | Cub amb Radio 3 | 20 × 40 × 8 |
| Estabilitzador | Cub | 90 × 25 × 0,6 |
| Derives (2) | Cub | 1 × 25 × 25 |
| Encaixos (4) | Cub 8 × 8 amb forat 4,4 × 4,4 | alçada 4 |
| Muntants (4) | Cub 4 × 4 | alçada 22 |

- Pes aproximat: **25 g** de PLA (amb farciment del 100 %). Temps d'impressió: ~1 h.
- Centre de gravetat: a uns **12 mm** de la vora d'atac de les ales (≈ 33 % de la corda). Es pot ajustar amb plastilina al morro.

### Què aprèn l'alumnat a Tinkercad

Arrossegar formes · canviar mides al panell de propietats · vistes (cub de vista, vista superior) · **Alinear** ·
moure amb el teclat (1 mm / 10 mm) · **Duplicar** · **forats** (*Hueco*) · **Agrupar** · **Exportar** en STL.

## Per al professorat

1. **Classe de Tinkercad.** Crea una classe a Tinkercad i dona el codi a l'alumnat (pas *Entra a Tinkercad*).
2. **Idioma.** Tinkercad no té català: la guia demana a l'alumnat que posi l'interfície en **castellà** (així coincideix amb les captures).
3. **Impressió.** PLA, capa 0,2 mm, **farciment 100 %**, sense suports. Si la impressora fa 180 × 180 mm, col·loca les peces en diagonal.
4. **Proposta de temporització:**
   - Sessió 1: Comencem + Peça 1 (fins a *Col·loca els 4 encaixos*).
   - Sessió 2: Agrupar, Peça 2 i exportar. (Impressió entre sessions.)
   - Sessió 3: Muntatge, centre de gravetat i proves de vol.
   - Sessions 4–6: Repte, cada alumne dissenya el seu avió.
   - Sessió 7: Competició (vegeu `fitxa-competicio.html`).
5. **Diferenciació per a 2n d'ESO (Tecnologia):** calcular la superfície alar, el pes a partir del volum (densitat del PLA 1,24 g/cm³)
   i la posició del centre de gravetat; justificar les decisions de disseny en una memòria.

## Editar la guia

- Els textos són a `js/passos.js`. Cada pas té un `titol`, un `text` i, opcionalment, una captura (`img`) amb
  rectangles vermells (`marques`, en percentatges de la imatge).
- Per veure-la en local cal un servidor (pel visor 3D): `python3 -m http.server` dins la carpeta i obre `http://localhost:8000`.
- Si canvies les mides de l'avió, actualitza també `tools/genera_stl.py` i torna'l a executar: `python3 tools/genera_stl.py`.

## Crèdits i llicència

- Disseny inspirat en el model *Flying Biplane* publicat a MakerWorld. Aquest repositori **no** inclou els fitxers originals:
  el biplà de la guia és una versió simplificada, feta de zero amb formes bàsiques de Tinkercad.
- Tinkercad és una marca d'Autodesk. Les captures de pantalla s'utilitzen amb finalitat educativa.
- Guia i models: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.ca) (vegeu `LICENSE.md`).
