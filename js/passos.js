// =====================================================================
//  CONTINGUT DE LA GUIA
//  Cada pas té: id, titol, text (HTML), i opcionalment:
//    img     -> captura de pantalla (carpeta img/)
//    marques -> rectangles vermells sobre la captura: [x%, y%, amplada%, alçada%, "etiqueta"]
//    valors  -> mesures que cal escriure: [["Longitud","36"], ...]
//    truc / compte -> caixes verdes / vermelles
//  Per afegir o canviar un pas, edita només aquest fitxer.
//
//  Totes les posicions (X, Y) es mesuren amb la REGLA posada a la cantonada
//  de davant a l'esquerra d'un pla de treball de 300 × 300 mm.
// =====================================================================
const K = (t) => `<kbd>${t}</kbd>`;
const UI = (t) => `<span class="ui">${t}</span>`;
const CTRL = K('Ctrl');
const NOU = (forma) => `Clica en un <b>lloc buit</b> (per no tenir res seleccionat) i arrossega un ${UI(forma)} al pla de treball.`;
const FORAT = `Clica ${UI('Hueco')} al panell: la forma es torna ratllada i transparent. Ara és un <b>forat</b>.`;
const POS = `Escriu la posició als números del costat de la regla (X, Y) i l'<b>elevació</b>.`;

const SECCIONS = [
  // -------------------------------------------------------------------
  {
    titol: 'Comencem',
    passos: [
      {
        id: 'inici',
        titol: 'Què farem?',
        img: 'img/c16-peca1-final.jpg',
        peu: 'La peça 1 (el cos) acabada a Tinkercad. La peça 2 (l\'ala de dalt) s\'hi encaixa a sobre.',
        text: `
          <p>Dissenyaràs amb <b>Tinkercad</b> aquest <b>biplà planador</b> (un avió amb dues ales), l'imprimirem en 3D i
          després el faràs volar. Quan acabis, dissenyaràs <b>el teu propi avió</b> per a la competició de vol de la classe.</p>
          <p>El biplà té <b>dues peces</b>, i cadascuna es fa en un disseny de Tinkercad diferent:</p>
          <ul>
            <li><b style="color:#f08a24">Peça 1 – el cos</b>: ala de baix, cua, fuselatge i morro. És molt prim: una
              <b>pell de 0,2 mm</b> reforçada amb nervis d'1 mm.</li>
            <li><b style="color:#1f6fd1">Peça 2 – l'ala de dalt</b>: una ala igual de prima amb els <b>muntants</b> (els pals que
              la sostenen) i la <b>cabana</b> central en forma de V, que s'encaixen a la peça 1.</li>
          </ul>`,
        despres: `
          <div class="box info"><strong>Com fer servir aquesta guia</strong>
          Posa aquesta guia i Tinkercad <b>una al costat de l'altra</b> a la pantalla. Fes cada pas, comprova que la teva
          pantalla s'assembla a la captura i prem <b>Següent →</b>. Els requadres vermells numerats t'indiquen on has de clicar.
          Pots clicar una captura per veure-la més gran.</div>
          <p>És un avió de precisió: hi ha moltes mesures amb decimals. Copia-les <b>exactament</b>. Necessitaràs unes
          <b>3 sessions</b>. Tinkercad desa el disseny tot sol, i el pròxim dia continues per on ho havies deixat
          (la guia recorda els passos que has marcat com a <b>Fet!</b>).</p>`,
      },
      {
        id: 'entrar',
        titol: 'Entra a Tinkercad',
        text: `
          <ol>
            <li>Obre <a href="https://www.tinkercad.com/joinclass" target="_blank" rel="noopener">tinkercad.com/joinclass</a>.</li>
            <li>Escriu el <b>codi de classe</b> que et donarà el professor o la professora.</li>
            <li>Escriu el teu <b>sobrenom</b> (el que t'hagi donat el professorat) i entra.</li>
          </ol>`,
        compte: `No facis servir el teu nom complet ni dades personals com a sobrenom.`,
      },
      {
        id: 'idioma',
        titol: 'Posa Tinkercad en castellà',
        img: 'img/00a-idioma-peu.jpg',
        marques: [[57, 23.9, 29.5, 5.2, '1']],
        peu: 'Al final de la pàgina principal hi ha el selector d\'idioma.',
        text: `
          <p>A alguns ordinadors Tinkercad surt en anglès i a d'altres en castellà. Tinkercad <b>no té català</b>, així que
          tots el posarem en <b>castellà</b>: així la teva pantalla serà igual que les captures d'aquesta guia.</p>
          <ol>
            <li>A la pàgina principal de Tinkercad, baixa fins <b>a baix de tot</b>.</li>
            <li>Busca el desplegable de l'idioma (posarà <i>English</i> o un altre idioma) i clica-hi.</li>
            <li>Tria ${UI('Español')}. La pàgina es tornarà a carregar en castellà.</li>
          </ol>`,
        despres: `
          <figure class="shot"><img src="img/00b-idioma-espanol.jpg" alt="Selector d'idioma amb Español triat">
          <div class="mk" style="left:57%;top:47.3%;width:29.5%;height:5.2%"><span>✓</span></div>
          <figcaption>Ja està: ara tot surt en castellà.</figcaption></figure>`,
        truc: `Si ja ets dins de l'editor 3D, torna enrere amb el logotip de Tinkercad (a dalt a l'esquerra) per veure el peu de pàgina.`,
      },
      {
        id: 'crear',
        titol: 'Crea un disseny 3D nou',
        img: 'img/01-crear-disseny.jpg',
        marques: [[75.3, 11.3, 13.2, 7, '1'], [64, 19.6, 23.6, 7.4, '2']],
        text: `
          <ol>
            <li>Clica el botó ${UI('+ Crear')} (a dalt a la dreta).</li>
            <li>Tria ${UI('Diseño 3D')}. S'obrirà l'editor.</li>
          </ol>`,
        compte: `No triïs <i>Circuitos</i> ni <i>Codeblocks</i>: són per a altres coses.`,
      },
      {
        id: 'interficie',
        titol: 'Coneix l\'editor',
        img: 'img/04-cub-nou.jpg',
        marques: [[4, 0.4, 22, 5.6, '1'], [2, 15.2, 6.6, 11.4, '2'], [0.6, 27.8, 5, 37.4, '3'], [14, 37.5, 49, 46, '4'], [77.3, 22.6, 22.5, 77, '5'], [0.4, 6.6, 76, 6, '6'], [77, 6.6, 22.8, 6, '7']],
        text: `
          <ol>
            <li><b>Nom del disseny.</b> Clica-hi per canviar-lo.</li>
            <li><b>Cub de vista.</b> Clica una cara (per exemple ${UI('SUPERIOR')}) per mirar des d'aquell costat.</li>
            <li><b>Botons de vista:</b> 🏠 vista inicial, ajustar a la selecció, apropar ${UI('+')}, allunyar ${UI('−')}.</li>
            <li><b>Pla de treball.</b> És on construïm.</li>
            <li><b>Formes bàsiques.</b> Les peces que arrossegarem al pla de treball. A sobre hi ha la ${UI('Regla')} (l'escaire).</li>
            <li><b>Barra d'eines:</b> copiar, enganxar, duplicar, esborrar, desfer… i també ${UI('Agrupar')} i ${UI('Reflejar')}.</li>
            <li>${UI('Exportar')}: per descarregar el fitxer per a la impressora 3D.</li>
          </ol>`,
        compte: `<b>Ordinadors Mac:</b> a tota la guia, on posa ${K('Ctrl')} fes servir la tecla ${K('⌘ cmd')}.`,
        truc: `Per girar la vista, arrossega amb el <b>botó dret</b> del ratolí. Per apropar-te, fes servir la <b>roda</b>.
               Si et perds, clica la caseta 🏠.`,
      },
      {
        id: 'nom',
        titol: 'Posa nom al disseny',
        img: 'img/04-cub-nou.jpg',
        marques: [[4, 0.4, 22, 5.6, '1']],
        text: `
          <p>Tinkercad posa un nom estrany a cada disseny. Canvia'l perquè el trobis fàcilment:</p>
          <ol>
            <li>Clica el nom, a dalt a l'esquerra.</li>
            <li>Escriu <b>Biplà peça 1 - el teu nom</b> (per exemple <i>Biplà peça 1 - Laia</i>) i prem ${K('Enter')}.</li>
          </ol>`,
      },
    ],
  },
  // -------------------------------------------------------------------
  {
    titol: 'Prepara l\'espai de treball',
    passos: [
      {
        id: 'pla-300',
        titol: 'Pla de treball de 300 × 300 mm',
        img: 'img/b01-pla-300.jpg',
        marques: [[45.5, 67.5, 21, 13.5, '2'], [53, 89.5, 13.5, 5.5, '3']],
        text: `
          <p>L'avió fa més de 200 mm d'ample i el pla de treball normal és massa petit. El farem més gran:</p>
          <ol>
            <li>Clica ${UI('Configuración')} (a baix a la dreta, sobre <i>Ajustar rejilla</i>).</li>
            <li>A ${UI('Anchura')} i ${UI('Longitud')} escriu <b>300</b> i <b>300</b>.</li>
            <li>Clica ${UI('Cerrar configuración')}.</li>
          </ol>`,
      },
      {
        id: 'rejilla',
        titol: 'Ajusta la quadrícula a 0,1 mm',
        img: 'img/c01-rejilla.jpg',
        marques: [[63.5, 95.5, 15.5, 4.5, '1'], [70.5, 70.5, 8, 4, '2']],
        text: `
          <p>Quan mous una forma amb el ratolí o amb les fletxes, salta d'una quantitat fixa. Com que farem peces molt fines,
          posarem salts de 0,1 mm:</p>
          <ol>
            <li>Clica el desplegable ${UI('Ajustar Rejilla')} (a baix a la dreta).</li>
            <li>Tria ${UI('0,1 mm')}.</li>
          </ol>`,
      },
      {
        id: 'regla',
        titol: 'Posa la regla a la cantonada',
        img: 'img/c02-regla.jpg',
        marques: [[85.5, 12.5, 7, 9, '2'], [20.5, 79, 4, 6, '3']],
        text: `
          <p>La ${UI('Regla')} ens dirà la <b>posició exacta</b> de cada forma. Totes les posicions d'aquesta guia es mesuren des d'ella.</p>
          <ol>
            <li>Clica la cara ${UI('SUPERIOR')} del cub de vista per mirar des de dalt i allunya la vista amb ${UI('−')}
              fins que vegis tot el pla.</li>
            <li>Clica l'eina ${UI('Regla')} (l'escaire, sobre les formes).</li>
            <li>Clica exactament la <b>cantonada de baix a l'esquerra</b> del pla de treball. Apareix l'escaire amb un cercle.</li>
          </ol>`,
        compte: `No moguis mai la regla! Si la treus o la canvies de lloc, totes les posicions sortiran malament.
          Si cliques la ✕ de la regla, desapareix: torna-la a posar a la mateixa cantonada.`,
      },
      {
        id: 'com-escriure',
        titol: 'Com s\'escriuen les mesures',
        img: 'img/c03-ala-bloc.jpg',
        marques: [[57.7, 38, 19, 35, '1'], [24, 84.5, 5.5, 4, '2'], [16.5, 70.5, 5.5, 4, '3'], [21.5, 57.5, 5.5, 4, 'A']],
        peu: 'Un cub seleccionat: mides al panell (1), distàncies a la regla (2 i 3) i mides sobre el pla (A).',
        text: `
          <p>Quan selecciones una forma, Tinkercad et deixa escriure números en <b>dos llocs</b>:</p>
          <ol>
            <li><b>El panell de la dreta</b>: ${UI('Longitud')} (de davant a darrere), ${UI('Anchura')} (d'esquerra a dreta),
              ${UI('Altura')} (de baix a dalt) i altres valors com ${UI('Radio')} o ${UI('Lados')}.</li>
            <li><b>X</b>: el número de sota la regla és la distància de la regla a la <b>vora esquerra</b> de la forma.</li>
            <li><b>Y</b>: el número de l'esquerra és la distància de la regla a la <b>vora de davant</b> (la de baix a la pantalla).</li>
          </ol>
          <p>(A) Sobre el pla també hi ha les <b>mides</b> de la forma, i al costat de l'altura, l'<b>elevació</b>
          (a quina alçada del pla és la forma).</p>
          <p>Per canviar qualsevol número: <b>clica'l, escriu el valor nou i prem ${K('Enter')}</b>.</p>`,
        compte: `<ul>
          <li>Escriu els decimals amb <b>punt</b>: <b>30.24</b> (no 30,24).</li>
          <li>El panell no deixa passar de <b>200</b>. Si una mida és més gran, escriu-la al número de sobre el pla.</li>
          <li>Algunes formes (${UI('Cuña')}, ${UI('Cilindro')}…) no tenen mides al panell: escriu-les sobre el pla.</li>
          <li>Les mesures de l'elevació poden ser <b>negatives</b>: vol dir que la forma queda una mica per sota del pla.</li>
        </ul>`,
        truc: `Si et confons de número, prem ${CTRL} + ${K('Z')} per desfer.`,
      },
    ],
  },
  // -------------------------------------------------------------------
  {
    titol: 'Peça 1: el cos',
    passos: [
      {
        id: 'ala-bloc',
        titol: 'El bloc de l\'ala de baix',
        valors: [['Radio', '5'], ['Longitud', '30.24'], ['Anchura', '180'], ['Altura', '10'], ['X', '60'], ['Y', '109.9']],
        img: 'img/c03-ala-bloc.jpg',
        marques: [[57.7, 38, 19, 35, '2'], [24, 84.5, 5.5, 4, '3'], [16.5, 70.5, 5.5, 4, '3']],
        text: `
          <p>Començarem per la forma de l'ala de baix. Primer fem un bloc gruixut; més endavant el "llescarem" per deixar-lo de 0,2 mm.</p>
          <ol>
            <li>${NOU('Cubo')}</li>
            <li>Al panell, escriu les mides: ${UI('Radio')} 5 (arrodoneix les puntes), ${UI('Longitud')} 30.24,
              ${UI('Anchura')} 180 i ${UI('Altura')} 10.</li>
            <li>Escriu la posició a la regla: <b>X 60</b> i <b>Y 109.9</b>.</li>
          </ol>`,
      },
      {
        id: 'ala-rombes',
        titol: 'Les vores en punta de l\'ala',
        valors: [['Lados', '4'], ['Amplada', '170'], ['Llargada', '7.42'], ['X', '65'], ['Y', '106.2 i 136.4']],
        img: 'img/c04-rombe.jpg',
        marques: [[58, 38.5, 17.5, 7, '2'], [36.5, 67.5, 6, 4, '3'], [23.5, 61, 4.5, 4, '3'], [25, 84.5, 4.5, 4, '4'], [16.5, 70.5, 5, 4, '4']],
        text: `
          <p>Les vores de davant i de darrere de l'ala acaben en punta. Ho farem amb dos <b>rombes</b>.</p>
          <ol>
            <li>${NOU('Polígono')} És el prisma blau fosc de 6 costats: baixa una mica a la llista de formes per trobar-lo.</li>
            <li>Al panell, posa ${UI('Lados')} <b>4</b>: ara és un rombe.</li>
            <li>El polígon no té mides al panell: escriu-les <b>sobre el pla</b>: amplada <b>170</b> i llargada <b>7.42</b>.</li>
            <li>Posició: <b>X 65</b>, <b>Y 106.2</b>. El rombe queda a la vora de davant del bloc.</li>
            <li>Prem ${CTRL} + ${K('D')} (duplicar) i canvia només la <b>Y</b> de la còpia a <b>136.4</b> (vora de darrere).</li>
          </ol>`,
      },
      {
        id: 'ala-agrupa',
        titol: 'Agrupa la forma de l\'ala',
        img: 'img/c05-ala-grup.jpg',
        marques: [[22, 58, 5.5, 4.5, '✓']],
        text: `
          <ol>
            <li>Prem ${CTRL} + ${K('A')} per seleccionar-ho tot (el bloc i els dos rombes).</li>
            <li>Clica ${UI('Agrupar')} a la barra d'eines (o ${CTRL} + ${K('G')}).</li>
          </ol>
          <p>Ara l'ala té forma d'hexàgon allargat amb les puntes arrodonides. Comprova que mesura <b>180 × 37.62</b>.</p>`,
      },
      {
        id: 'cua',
        titol: 'La cua',
        valors: [['Radio', '5'], ['Longitud', '19.24'], ['Anchura', '202'], ['Altura', '10'], ['X', '49'], ['Y', '207.9']],
        img: 'img/c06-cua-bloc.jpg',
        marques: [[36, 49, 7, 4.5, '2'], [70.5, 62, 7.5, 5, '!']],
        text: `
          <p>La cua es fa igual que l'ala, però més estreta i més llarga.</p>
          <ol>
            <li>${NOU('Cubo')} Posa ${UI('Radio')} 5, ${UI('Longitud')} 19.24 i ${UI('Altura')} 10.</li>
            <li>L'${UI('Anchura')} és <b>202</b>: el panell s'atura a 200 (!), així que escriu 202 al número de l'amplada <b>sobre el pla</b>.</li>
            <li>Posició: <b>X 49</b>, <b>Y 207.9</b>.</li>
            <li>Rombes: ${UI('Polígono')} amb ${UI('Lados')} 4, amplada <b>193</b> i llargada <b>8.43</b>, a <b>X 53.5</b> i <b>Y 203.7</b>.
              Duplica'l (${CTRL} + ${K('D')}) i posa la còpia a <b>Y 222.9</b>.</li>
            <li>Selecciona les tres formes de la cua arrossegant un <b>requadre</b> al seu voltant (comença en un lloc buit) i
              clica ${UI('Agrupar')}.</li>
          </ol>`,
        compte: `Al pas 5 no facis ${CTRL} + ${K('A')}: també agafaria l'ala, i no volem ajuntar-les encara.`,
      },
      {
        id: 'tall-pell',
        titol: 'Llesca les dues ales a 0,2 mm',
        valors: [['Longitud', '160'], ['Anchura', '240'], ['Altura', '4.8'], ['X', '30'], ['Y', '85']],
        img: 'img/c07-forat-tall.jpg',
        marques: [[66, 20.5, 8, 11.5, '2'], [37, 70.5, 6, 4, '3']],
        text: `
          <p>L'ala i la cua fan 10 mm de gruix. Amb dos forats gegants n'esborrarem tot menys una làmina de <b>0,2 mm</b>
          (el gruix d'una sola capa de la impressora).</p>
          <ol>
            <li>${NOU('Cubo')}</li>
            <li>${FORAT}</li>
            <li>Mides: ${UI('Longitud')} 160, ${UI('Altura')} 4.8 i amplada <b>240</b> (sobre el pla). Posició: <b>X 30</b>, <b>Y 85</b>.
              Aquest forat tapa les dues ales i les "talla" des de 0 fins a 4,8 mm.</li>
          </ol>`,
        despres: `
          <figure class="shot"><img src="img/c08-forat-alt.jpg" alt="Segon forat, de 30 mm d'altura">
          <div class="mk" style="left:58%;top:67.5%;width:17.5%;height:6%"><span>4</span></div>
          <figcaption>4. Prem ${CTRL} + ${K('D')} per duplicar el forat i canvia l'${UI('Altura')} de la còpia a <b>30</b>.</figcaption></figure>
          <p>5. Canvia l'<b>elevació</b> de la còpia a <b>5</b> (el número al costat de l'altura, sobre el pla). Aquest forat ho talla tot
          des de 5 mm cap amunt. Entre els dos forats només queda la làmina de 4,8 a 5 mm.</p>`,
        truc: `Gira una mica la vista (botó dret del ratolí) per veure bé els forats i el número de l'elevació.`,
      },
      {
        id: 'pell',
        titol: 'Agrupa i baixa la pell',
        img: 'img/c09-pell.jpg',
        marques: [[60, 62, 8, 4.5, '2']],
        text: `
          <ol>
            <li>${CTRL} + ${K('A')} i ${UI('Agrupar')}. Els forats es mengen el que sobra i queden l'ala i la cua de <b>0,2 mm</b>.</li>
            <li>La làmina queda flotant a 4,8 mm. Canvia la seva <b>elevació</b> a <b>0</b> perquè toqui el pla.</li>
          </ol>
          <p>Ja tens la <b>pell</b> de la peça 1. Ara li farem les ranures i els nervis.</p>`,
      },
      {
        id: 'ranures',
        titol: 'Les ranures',
        valors: [['Muntants: 2 × 25 × 10', 'X 90 i 208 · Y 111.2 · Elev. −0.8'], ['Timó: 0.5 × 8 × 10', 'X 114.55 · 139.55 · 159.95 · 184.95 · Y 225.4 · Elev. −1']],
        img: 'img/c10-ranures.jpg',
        text: `
          <p>Ara farem 6 forats a la pell (mides en ordre: amplada × longitud × altura):</p>
          <ol>
            <li><b>2 ranures dels muntants</b>, a l'ala: ${NOU('Cubo')} ${FORAT}
              Mides: ${UI('Anchura')} 2, ${UI('Longitud')} 25, ${UI('Altura')} 10. Posició: <b>X 90</b>, <b>Y 111.2</b>, elevació <b>−0.8</b>.
              Copia'l (${CTRL} + ${K('C')}, ${CTRL} + ${K('V')}) i posa la còpia a <b>X 208</b>, <b>Y 111.2</b>, elevació <b>−0.8</b>.</li>
            <li><b>4 ranures del timó</b>, a la vora de darrere de la cua: un forat de ${UI('Anchura')} 0.5, ${UI('Longitud')} 8,
              ${UI('Altura')} 10 a <b>Y 225.4</b>, elevació <b>−1</b>, i amb X <b>114.55</b>, <b>139.55</b>, <b>159.95</b> i <b>184.95</b>
              (fes-ne un i després copia i enganxa els altres tres).</li>
            <li>${CTRL} + ${K('A')} i ${UI('Agrupar')}: les ranures queden retallades a la pell.</li>
          </ol>`,
        compte: `<b>Duplicar repeteix l'últim canvi!</b> El botó ${UI('Duplicar')} (${CTRL} + ${K('D')}) de Tinkercad es diu
          <i>duplicar y repetir</i>: si acabes de canviar una mida o una posició i dupliques, la còpia <b>repeteix el canvi</b> i surt
          diferent. Per fer còpies exactes, fes servir <b>copiar i enganxar</b> (${CTRL} + ${K('C')}, ${CTRL} + ${K('V')}) i
          després escriu la posició nova. Comprova sempre les mides de la còpia.`,
        truc: `Les 4 ranures del timó deixen dues pestanyes a la cua que podràs doblegar per ajustar el vol.`,
      },
      {
        id: 'costelles',
        titol: 'Els nervis de les ranures',
        valors: [['Longitud', '21'], ['Anchura', '2'], ['Altura', '1'], ['X', '90 i 208'], ['Y', '113.2'], ['Elevació', '0']],
        img: 'img/c11-costelles.jpg',
        marques: [[57.7, 52, 19, 21, '1'], [2.5, 83, 5.5, 4, '2']],
        text: `
          <p>Ara comencem els <b>nervis</b>: tires sòlides d'1 mm d'alt que fan rígida la pell.</p>
          <ol>
            <li>${NOU('Cubo')} Mides: ${UI('Longitud')} 21, ${UI('Anchura')} 2, ${UI('Altura')} 1.</li>
            <li>Posició: <b>X 90</b>, <b>Y 113.2</b>, elevació <b>0</b>: queda a sobre de la ranura esquerra.</li>
            <li>Fes-ne un altre igual (o copia i enganxa) a <b>X 208</b>, <b>Y 113.2</b>.</li>
          </ol>
          <p>Cada nervi tapa el mig de la seva ranura i en deixa dos foradets als extrems: allà s'hi clavaran els muntants de l'ala de dalt.</p>`,
        compte: `A partir d'ara <b>no facis ${CTRL} + ${K('A')} i Agrupar</b> fins al final de la peça: la pell ja està retallada
          i els nervis s'hi han d'afegir sense que cap altre forat els retalli.`,
      },
      {
        id: 'llarguer-ala',
        titol: 'El llarguer de l\'ala, en V',
        valors: [['Longitud', '2.5'], ['Anchura', '90'], ['Altura', '1'], ['Gir', '2.5° i −5°'], ['X', '149.89 i 60.09'], ['Y', '121.1']],
        img: 'img/c12-llarg-ala.jpg',
        text: `
          <p>El <b>llarguer</b> és el nervi llarg que va d'una punta a l'altra de l'ala. Té forma de V molt oberta (2,5°),
          així que el farem en dues meitats.</p>
          <ol>
            <li>${NOU('Cubo')} Mides: ${UI('Longitud')} 2.5, ${UI('Anchura')} 90, ${UI('Altura')} 1.</li>
            <li><b>Gira'l 2,5°</b>: a la vista ${UI('SUPERIOR')}, clica (sense arrossegar) la <b>fletxa corba</b> que surt al costat de la forma.
              Apareix un requadre amb l'angle: escriu <b>2.5</b> i prem ${K('Enter')}.</li>
            <li>Posició: <b>X 149.89</b>, <b>Y 121.1</b>, elevació 0. És la meitat dreta.</li>
            <li>Duplica-la (${CTRL} + ${K('D')}), clica la fletxa corba de la còpia i escriu <b>−5</b>. Posició: <b>X 60.09</b>, <b>Y 121.1</b>.</li>
            <li><b>Osques de plegat</b>: un ${UI('Cubo')} fet ${UI('Hueco')} de ${UI('Anchura')} 0.5, ${UI('Longitud')} 8, ${UI('Altura')} 1
              a <b>X 215</b>, <b>Y 120.31</b>, elevació <b>0.6</b>. Fes-ne un altre a <b>X 84.5</b> (mateixa Y i elevació).</li>
          </ol>`,
        compte: `L'angle que escrius és un gir <b>a partir de com està ara</b> la forma. La còpia ja estava girada +2,5°, per
          això cal girar-la −5° per arribar a −2,5°.`,
        truc: `Les osques fan el llarguer més prim en aquell punt: per allà podràs doblegar les puntes de l'ala cap amunt.`,
      },
      {
        id: 'llarguer-cua',
        titol: 'El llarguer de la cua',
        valors: [['Longitud', '2.5'], ['Anchura', '101.5'], ['Altura', '0.8'], ['Gir', '−2.5° i 5°'], ['X', '149.9 i 48.6'], ['Y', '213.9']],
        img: 'img/c13-llarg-cua.jpg',
        marques: [[33.5, 39, 7, 4.5, '4']],
        text: `
          <ol>
            <li>${NOU('Cubo')} Mides: ${UI('Longitud')} 2.5, ${UI('Anchura')} 101.5, ${UI('Altura')} 0.8.</li>
            <li>Gira'l <b>−2.5</b>° amb la fletxa corba i posa'l a <b>X 149.9</b>, <b>Y 213.9</b>.</li>
            <li>Duplica'l, gira la còpia <b>5</b>° i posa-la a <b>X 48.6</b>, <b>Y 213.9</b>.</li>
            <li><b>Osques</b>: forat de ${UI('Anchura')} 1, ${UI('Longitud')} 8, ${UI('Altura')} 1 a <b>X 194.01</b>, <b>Y 213.36</b>,
              elevació <b>0.6</b>, i un altre igual a <b>X 105.01</b>.</li>
          </ol>`,
        truc: `Per aquestes osques doblegaràs les puntes de la cua cap amunt: faran de <b>derives</b> (les aletes verticals).`,
      },
      {
        id: 'fuselatge',
        titol: 'El fuselatge',
        valors: [['Longitud', '141'], ['Anchura', '3'], ['Altura', '1.5'], ['X', '148.5'], ['Y', '90']],
        img: 'img/c14-fuselatge.jpg',
        marques: [[57.7, 52, 19, 21, '1'], [29, 56.5, 6, 4.5, '1']],
        text: `
          <p>El fuselatge és la biga que va del morro a la cua. Té dues parts:</p>
          <ol>
            <li><b>La biga</b>: ${NOU('Cubo')} ${UI('Longitud')} 141, ${UI('Anchura')} 3, ${UI('Altura')} 1.5.
              Posició: <b>X 148.5</b>, <b>Y 90</b>, elevació 0.</li>
            <li><b>La falca</b>, que fa el fuselatge més alt a davant: arrossega una ${UI('Cuña')} (la falca verda).
              No té mides al panell: escriu sobre el pla amplada <b>3</b>, llargada <b>114</b> i altura <b>5.6</b>.
              Posició: <b>X 148.5</b>, <b>Y 94</b>, elevació 0.</li>
          </ol>
          <p>La part alta de la falca ha de quedar <b>cap al morro</b> (a baix de la pantalla, a la vista superior).</p>`,
      },
      {
        id: 'morro',
        titol: 'El morro',
        valors: [['Triangle', '19.92 × 45 × 6'], ['Forat', '30 × 40 × 10'], ['Cilindre gran', '20 × 20 × 6'], ['Cilindre petit', '12 × 12 × 6']],
        img: 'img/c15-morro-tall.jpg',
        marques: [[66, 20.5, 8, 11.5, '2'], [35.5, 79, 6, 13, '2']],
        peu: 'El forat (seleccionat) talla la punta del triangle.',
        text: `
          <p>El morro té forma de pala i és la part que pesa més: fa que l'avió vagi recte.</p>
          <ol>
            <li><b>Triangle</b>: arrossega un ${UI('Polígono')} i posa ${UI('Lados')} <b>3</b>. Sobre el pla: amplada <b>19.92</b>,
              llargada <b>45</b>, altura <b>6</b>. Posició: <b>X 140.04</b>, <b>Y 31.5</b>, elevació 0.</li>
            <li><b>Retalla'n la punta</b>: un ${UI('Cubo')} fet ${UI('Hueco')} de ${UI('Longitud')} 40, ${UI('Anchura')} 30,
              ${UI('Altura')} 10 a <b>X 135</b>, <b>Y 26</b>. Selecciona el forat i el triangle (${K('⇧ Maj')} + clic) i ${UI('Agrupar')}.</li>
            <li><b>Cilindre gran</b>: arrossega un ${UI('Cilindro')}, altura <b>6</b> sobre el pla (fa 20 × 20) i posa'l a <b>X 140</b>, <b>Y 74</b>.</li>
            <li><b>Cilindre petit</b>: duplica'l, canvia l'amplada i la llargada a <b>12</b> i posa'l a <b>X 144</b>, <b>Y 60</b>.</li>
          </ol>`,
        compte: `Abans de posar les mides d'una forma nova, comprova que la tens seleccionada (el nom surt a dalt del panell).
          Si arrossegues una forma i no apareix, els números que escriguis canviaran la forma anterior.`,
      },
      {
        id: 'tunel',
        titol: 'El túnel de la cabana',
        valors: [['Longitud', '5'], ['Anchura', '3.2'], ['Altura', '4'], ['X', '148.4'], ['Y', '121.2'], ['Elevació', '−1']],
        text: `
          <p>Al mig de l'ala, el fuselatge té un forat on encaixarà la peça central de l'ala de dalt.</p>
          <ol>
            <li>${NOU('Cubo')} ${FORAT}</li>
            <li>Mides: ${UI('Longitud')} 5, ${UI('Anchura')} 3.2, ${UI('Altura')} 4.</li>
            <li>Posició: <b>X 148.4</b>, <b>Y 121.2</b>, elevació <b>−1</b>.</li>
          </ol>`,
      },
      {
        id: 'agrupa-1',
        titol: 'Agrupa la peça 1',
        img: 'img/c16-peca1-final.jpg',
        peu: 'La peça 1 acabada.',
        text: `
          <ol>
            <li>Prem ${CTRL} + ${K('A')} per seleccionar-ho tot.</li>
            <li>Clica ${UI('Agrupar')} (${CTRL} + ${K('G')}). Totes les formes es fusionen en una sola peça.</li>
            <li>Per canviar el color, clica el cercle de ${UI('Sólido')} al panell i tria el <b>taronja</b>.</li>
          </ol>
          <p>🎉 <b>La peça 1 ja està acabada!</b> Ha de mesurar <b>203 × 171.33 × 6 mm</b>. Gira la vista per veure-la en 3D.</p>`,
        truc: `Si la mida no coincideix, desagrupa (${CTRL} + ${K('⇧ Maj')} + ${K('G')}) i revisa les posicions dels passos anteriors.`,
      },
    ],
  },
  // -------------------------------------------------------------------
  {
    titol: 'Peça 2: l\'ala de dalt',
    passos: [
      {
        id: 'p2-nou',
        titol: 'Un disseny nou per a la peça 2',
        text: `
          <p>L'ala de dalt la farem en un <b>disseny nou</b>, perquè s'imprimeix per separat.</p>
          <ol>
            <li>Torna a la pàgina principal (logotip de Tinkercad) i crea un ${UI('Diseño 3D')} nou.</li>
            <li>Posa-li de nom <b>Biplà peça 2 - el teu nom</b>.</li>
            <li>Prepara'l igual que el primer: pla de <b>300 × 300</b>, quadrícula de <b>0,1 mm</b> i la ${UI('Regla')}
              a la <b>cantonada de baix a l'esquerra</b>, des de la vista ${UI('SUPERIOR')}.</li>
          </ol>`,
      },
      {
        id: 'p2-pell',
        titol: 'La pell de l\'ala de dalt',
        valors: [['Forats', '190 × 45'], ['X', '55'], ['Y', '102.4'], ['Altura', '4.8 i 30'], ['Elevació', '0 i 5']],
        img: 'img/c20-p2-pell.jpg',
        text: `
          <p>La forma de l'ala de dalt és <b>exactament igual</b> que la de l'ala de baix:</p>
          <ol>
            <li>Bloc: ${UI('Cubo')} amb ${UI('Radio')} 5, ${UI('Longitud')} 30.24, ${UI('Anchura')} 180, ${UI('Altura')} 10, a <b>X 60</b>, <b>Y 109.9</b>.</li>
            <li>Rombes: ${UI('Polígono')} amb ${UI('Lados')} 4, amplada 170, llargada 7.42, a <b>X 65</b> i <b>Y 106.2</b>; la còpia a <b>Y 136.4</b>.</li>
            <li>Forat de tall: ${UI('Cubo')} ${UI('Hueco')} amb ${UI('Anchura')} <b>190</b>, ${UI('Longitud')} <b>45</b>, ${UI('Altura')} 4.8,
              a <b>X 55</b>, <b>Y 102.4</b>. Duplica'l, ${UI('Altura')} <b>30</b> i elevació <b>5</b>.</li>
            <li>${CTRL} + ${K('A')}, ${UI('Agrupar')} i elevació <b>0</b>.</li>
          </ol>`,
        truc: `Aquí no hi ha cua, i per això els forats de tall poden ser més petits que a la peça 1.`,
      },
      {
        id: 'p2-llarguer',
        titol: 'Llarguer, nervis i osques',
        valors: [['Llarguer', '2.5 × 90.3 × 1'], ['Nervis', '35 × 2 × 1'], ['Osques', '6 × 0.5 × 1']],
        text: `
          <ol>
            <li><b>Llarguer en V</b>: ${UI('Cubo')} de ${UI('Longitud')} 2.5, ${UI('Anchura')} <b>90.3</b>, ${UI('Altura')} 1.
              Gira'l <b>2.5</b>° i posa'l a <b>X 149.73</b>, <b>Y 121.09</b>. Duplica'l, gira la còpia <b>−5</b>° i posa-la a <b>X 59.95</b>, <b>Y 121.09</b>.</li>
            <li><b>Nervis dels muntants</b>: ${UI('Cubo')} de ${UI('Longitud')} <b>35</b>, ${UI('Anchura')} 2, ${UI('Altura')} 1
              a <b>X 208</b>, <b>Y 107.7</b>, i un altre igual a <b>X 90</b>, <b>Y 107.7</b>.</li>
            <li><b>Osques de plegat</b>: forat de ${UI('Longitud')} 6, ${UI('Anchura')} 0.5, ${UI('Altura')} 1 a <b>X 215</b>,
              <b>Y 121.9</b>, elevació <b>0.6</b>, i un altre a <b>X 84.5</b>.</li>
          </ol>`,
        compte: `No agrupis res fins que t'ho digui la guia.`,
      },
      {
        id: 'p2-tirants',
        titol: 'Els 8 tirants diagonals',
        img: 'img/c21-p2-tirants.jpg',
        peu: 'Els 8 tirants formen triangles entre el llarguer i els nervis.',
        text: `
          <p>L'ala de dalt té 8 nervis en diagonal (<b>tirants</b>) que la fan molt rígida. Es fan per parelles: un a la dreta
          i el seu mirall a l'esquerra. Per a cada parella:</p>
          <ol>
            <li>${NOU('Cubo')} Posa l'${UI('Anchura')}, la ${UI('Longitud')} i ${UI('Altura')} 1 de la taula.</li>
            <li>Gira'l l'<b>angle</b> de la taula amb la fletxa corba (vista ${UI('SUPERIOR')}) i escriu-ne la posició.</li>
            <li>Duplica'l (${CTRL} + ${K('D')}), gira la còpia l'angle de la columna <b>còpia</b> i escriu-ne la posició.</li>
          </ol>
          <table class="dades">
            <tr><th>Parella</th><th>Anchura × Longitud</th><th>Angle</th><th>Posició (X, Y)</th><th>Còpia: angle</th><th>Còpia: posició</th></tr>
            <tr><td>A (centre, davant)</td><td>21.69 × 1.63</td><td>56.48</td><td>152.25, 104.45</td><td>−112.96</td><td>134.41, 104.45</td></tr>
            <tr><td>B (centre, darrere)</td><td>24.64 × 1.86</td><td>−65.59</td><td>153.51, 122.58</td><td>131.18</td><td>134.61, 122.58</td></tr>
            <tr><td>C (punta, davant)</td><td>18.58 × 1.41</td><td>−45</td><td>195.36, 110.69</td><td>90</td><td>90.5, 110.69</td></tr>
            <tr><td>D (punta, darrere)</td><td>16.65 × 1.34</td><td>45</td><td>196.76, 123.92</td><td>−90</td><td>90.52, 123.92</td></tr>
          </table>`,
        compte: `Abans de cada parella nova, clica en un <b>lloc buit</b>. Si no, el ${CTRL} + ${K('D')} podria repetir el gir anterior.
          Si un tirant surt torçat, prem ${CTRL} + ${K('Z')} i torna-ho a provar.`,
      },
      {
        id: 'p2-marc',
        titol: 'El marc de retall',
        valors: [['Longitud', '58'], ['Anchura', '200'], ['Altura', '2.9'], ['X', '50'], ['Y', '96.4']],
        img: 'img/c22-p2-marc.jpg',
        marques: [[12, 62, 7, 4.5, '1'], [37.5, 80.5, 6, 4.5, '1']],
        peu: 'El marc: un bloc amb un forat amb la forma exacta de l\'ala.',
        text: `
          <p>Alguns nervis sobresurten de la vora de l'ala. Els retallarem amb un <b>marc</b> que ho talla tot menys l'interior de l'ala.</p>
          <ol>
            <li>${NOU('Cubo')} Mides: ${UI('Longitud')} 58, ${UI('Anchura')} 200, ${UI('Altura')} 2.9. Posa'l a <b>X 50</b>, però de moment a
              <b>Y 200</b> (lluny de l'ala, per poder seleccionar la pell).</li>
            <li>Clica la <b>pell</b> de l'ala, duplica-la (${CTRL} + ${K('D')}) i a la còpia posa altura <b>3.1</b> i elevació <b>−0.07</b>.
              Fes-la ${UI('Hueco')}: és un forat amb la forma de l'ala.</li>
            <li>Selecciona el bloc del marc i torna'l a <b>Y 96.4</b>.</li>
            <li>Selecciona el bloc i el forat amb forma d'ala (${K('⇧ Maj')} + clic) i ${UI('Agrupar')}. Ja tens el marc.</li>
          </ol>`,
      },
      {
        id: 'p2-retalla',
        titol: 'Retalla l\'ala',
        img: 'img/c23-p2-ala-feta.jpg',
        peu: 'L\'ala de dalt retallada: cap nervi sobresurt de la vora.',
        text: `
          <ol>
            <li>Amb el marc seleccionat, clica ${UI('Hueco')}: tot el marc es converteix en forat.</li>
            <li>${CTRL} + ${K('A')} i ${UI('Agrupar')}. El marc es menja els trossos de nervi que sortien de l'ala.</li>
          </ol>
          <p>La part plana de l'ala de dalt ja està feta. Ara hi posarem els muntants.</p>`,
      },
      {
        id: 'p2-pals',
        titol: 'Muntant dret: pals, anelles i ganxo',
        valors: [['Pals', '2 × 2.5 × 24.2'], ['Anelles', '2.36 × 2.86 × 0.5'], ['Ganxo', '2 × 1 × 1']],
        text: `
          <p>Cada muntant té forma de <b>N</b>: dos pals drets i una diagonal. Comencem pel muntant de la dreta
          (mides en ordre: amplada × longitud × altura).</p>
          <ol>
            <li><b>Pals</b>: ${UI('Cubo')} de ${UI('Anchura')} 2, ${UI('Longitud')} 2.5, ${UI('Altura')} 24.2 a <b>X 208</b>, <b>Y 110.75</b>,
              elevació 0. Un altre d'igual a <b>X 208</b>, <b>Y 134.25</b>.</li>
            <li><b>Anelles</b> (fan que el pal quedi encaixat): ${UI('Cubo')} de ${UI('Anchura')} 2.36, ${UI('Longitud')} 2.86,
              ${UI('Altura')} 0.5 a <b>X 207.82</b>, <b>Y 134.07</b>, elevació <b>22.95</b>. Un altre a <b>X 207.82</b>, <b>Y 110.57</b>, elevació 22.95.</li>
            <li><b>Ganxo</b>: ${UI('Cubo')} de ${UI('Anchura')} 2, ${UI('Longitud')} 1, ${UI('Altura')} 1 a <b>X 208</b>, <b>Y 113.25</b>, elevació <b>21</b>.</li>
            <li><b>Punta del ganxo</b>: busca el ${UI('Techo')} (el teulat, més avall a la llista de formes). Sobre el pla:
              amplada <b>2</b>, llargada <b>2.4</b>, altura <b>1</b>. Gira'l <b>90</b>° amb la fletxa corba, fes-lo ${UI('Hueco')}
              i posa'l a <b>X 207.8</b>, <b>Y 113.25</b>, elevació <b>21</b>. Talla el ganxo en forma de falca.</li>
          </ol>`,
        truc: `Les peces són molt petites. Selecciona-les i clica el botó <b>ajustar a la selecció</b> (el 2n botó de l'esquerra)
          per apropar-t'hi. Després torna a la vista ${UI('SUPERIOR')}.`,
      },
      {
        id: 'p2-diagonal',
        titol: 'Muntant dret: la diagonal',
        valors: [['Anchura', '2'], ['Longitud', '2.62'], ['Altura', '39.31'], ['Inclinació', '−48.59°']],
        text: `
          <p>La diagonal està <b>inclinada</b>, així que s'ha de girar amb una de les altres fletxes.</p>
          <ol>
            <li>${NOU('Cubo')} Mides: ${UI('Anchura')} 2, ${UI('Longitud')} 2.62, ${UI('Altura')} 39.31.</li>
            <li>Clica una <b>cantonada</b> del cub de vista per veure-ho en 3D, i el botó <b>ajustar a la selecció</b>.</li>
            <li>A sobre de la forma hi ha <b>dues fletxes corbes</b> més. Clica la que fa girar la forma <b>cap endavant o cap enrere</b>,
              escriu <b>−48.59</b> i ${K('Enter')}. La part de dalt del pal ha d'anar cap al fons (allunyant-se de la vista inicial 🏠).</li>
            <li>Comprova les mides: ha de fer <b>2 × 31.2 × 27.97</b>. Si fa una altra cosa, has girat amb la fletxa equivocada:
              ${CTRL} + ${K('Z')} i prova l'altra.</li>
            <li>Posició: <b>X 208</b>, <b>Y 108.14</b>, elevació <b>−2.98</b>.</li>
          </ol>`,
        despres: `
          <h3>Retalla la diagonal</h3>
          <p>La diagonal sobresurt per dalt i per baix. La retallarem amb 4 forats, però lluny dels pals perquè no els tallin:</p>
          <ol>
            <li>Amb la diagonal seleccionada, canvia la seva <b>X</b> a <b>150</b>.</li>
            <li>Crea 4 forats (${UI('Cubo')} + ${UI('Hueco')}), tots a <b>X 149</b> i amb ${UI('Anchura')} 4:
              <table class="dades">
                <tr><th>Forat</th><th>Longitud × Altura</th><th>Y</th><th>Elevació</th></tr>
                <tr><td>Dalt</td><td>45 × 8</td><td>101.4</td><td>22</td></tr>
                <tr><td>Baix</td><td>45 × 8</td><td>101.4</td><td>−8</td></tr>
                <tr><td>Davant</td><td>9.3 × 38</td><td>101.45</td><td>−8</td></tr>
                <tr><td>Darrere</td><td>9.3 × 38</td><td>136.75</td><td>−8</td></tr>
              </table></li>
            <li>Amaga l'ala un moment: selecciona-la i clica la <b>bombeta</b> de dalt del panell. Així podràs seleccionar la diagonal i
              els 4 forats amb un requadre. ${UI('Agrupar')}. Ha de fer <b>2 × 26 × 22</b>.</li>
            <li>Torna la diagonal a <b>X 208</b>. Clica la bombeta de la barra d'eines per tornar a mostrar l'ala.</li>
          </ol>`,
        compte: `Abans de clicar ${UI('Hueco')}, comprova que no has mogut el control ${UI('Pasos')} sense voler (ha de posar 10).`,
      },
      {
        id: 'p2-mirall',
        titol: 'El muntant esquerre (mirall)',
        valors: [['X de la còpia', '89.82']],
        text: `
          <ol>
            <li>Selecciona les 7 peces del muntant dret: 2 pals, 2 anelles, el ganxo, el ${UI('Techo')} i la diagonal
              (amb ${K('⇧ Maj')} + clic, o amagant l'ala i fent un requadre). ${UI('Agrupar')}.</li>
            <li>Duplica'l (${CTRL} + ${K('D')}).</li>
            <li>Clica ${UI('Reflejar')} a la barra d'eines i després la <b>fletxa d'esquerra a dreta</b>: la còpia queda girada com en un mirall.</li>
            <li>Posa la còpia a <b>X 89.82</b> (la Y no canvia).</li>
          </ol>`,
      },
      {
        id: 'p2-cabana',
        titol: 'La cabana central en V',
        valors: [['Potes', '2.51 × 7.5 × 32'], ['Inclinació', '−33.34° i 66.68°'], ['Bloc', '2.98 × 5.01 × 3']],
        text: `
          <p>Al centre, l'ala de dalt s'aguanta amb dues potes que formen una V capgirada (com una tenda de campanya).</p>
          <ol>
            <li><b>Primera pota</b>: ${UI('Cubo')} de ${UI('Anchura')} 2.51, ${UI('Longitud')} 7.5, ${UI('Altura')} 32.
              En una vista 3D, inclina-la <b>−33.34</b>° amb la fletxa que la fa girar <b>cap a l'esquerra o la dreta</b>.
              Ha de fer <b>19.68 × 7.5 × 28.11</b> i la part de dalt ha d'anar cap a l'esquerra. Posició: <b>X 147.29</b>, <b>Y 119.9</b>, elevació <b>−3.05</b>.</li>
            <li><b>Segona pota</b>: duplica-la, clica <b>la mateixa fletxa</b> i escriu <b>66.68</b>. Posa-la a <b>X 133.02</b> (mateixa Y i elevació).</li>
            <li><b>4 forats</b> per retallar-la, tots de ${UI('Anchura')} 40 i a <b>X 130</b>:
              <table class="dades">
                <tr><th>Forat</th><th>Longitud × Altura</th><th>Inclinació</th><th>Y</th><th>Elevació</th></tr>
                <tr><td>Dalt</td><td>15 × 8.2</td><td>—</td><td>116.4</td><td>21.8</td></tr>
                <tr><td>Baix</td><td>15 × 8.2</td><td>—</td><td>116.4</td><td>−8.2</td></tr>
                <tr><td>Davant</td><td>8 × 40</td><td>2.23° (endavant/enrere)</td><td>112.84</td><td>−9.3</td></tr>
                <tr><td>Darrere</td><td>8 × 40</td><td>duplica el de davant i gira −5.53°</td><td>124.43</td><td>−9.43</td></tr>
              </table></li>
            <li>Selecciona les 2 potes i els 4 forats (requadre des de la vista ${UI('SUPERIOR')}; si s'hi afegeix l'ala, treu-la amb
              ${K('⇧ Maj')} + clic) i ${UI('Agrupar')}. Ha de fer <b>31.75 × 5.01 × 21.8</b>.</li>
            <li><b>Bloc d'encaix</b> (entra al túnel de la peça 1): ${UI('Cubo')} de ${UI('Anchura')} 2.98, ${UI('Longitud')} 5.01,
              ${UI('Altura')} 3 a <b>X 148.55</b>, <b>Y 121.19</b>, elevació <b>21.8</b>.</li>
          </ol>`,
        compte: `Els angles que escrius són <b>relatius</b>: la segona pota ja està inclinada −33,34°, i girant-la 66,68° queda a +33,34°.`,
      },
      {
        id: 'agrupa-2',
        titol: 'Agrupa la peça 2',
        img: 'img/c26-peca2-final.jpg',
        peu: 'La peça 2 acabada: els muntants queden cap amunt, així s\'imprimeix sense suports.',
        text: `
          <ol>
            <li>${CTRL} + ${K('A')} i ${UI('Agrupar')}.</li>
            <li>Pinta-la de <b>taronja</b> (o del color que vulguis).</li>
          </ol>
          <p>Ha de mesurar <b>179.99 × 37.62 × 24.8 mm</b>. Quan estigui impresa, la giraràs i clavaràs els muntants i la cabana a la peça 1.</p>`,
      },
    ],
  },
  // -------------------------------------------------------------------
  {
    titol: 'Comprova i exporta',
    passos: [
      {
        id: 'revisa',
        titol: 'Revisa el disseny',
        text: `
          <p>Compara les teves peces amb les captures dels passos <i>Agrupa la peça 1</i> i <i>Agrupa la peça 2</i>. Comprova les mides de cada peça agrupada:</p>
          <table class="dades">
            <tr><th>Peça</th><th>Anchura</th><th>Longitud</th><th>Altura</th></tr>
            <tr><td>Peça 1 (cos)</td><td>203</td><td>171.33</td><td>6</td></tr>
            <tr><td>Peça 2 (ala de dalt)</td><td>179.99</td><td>37.62</td><td>24.8</td></tr>
          </table>
          <p>Si alguna cosa no quadra, desagrupa i revisa els passos. Els errors més habituals són una posició amb un número canviat,
          una còpia feta amb <i>Duplicar</i> que ha repetit un canvi, i un gir amb la fletxa equivocada.</p>`,
      },
      {
        id: 'exporta',
        titol: 'Exporta per imprimir',
        img: 'img/32-exportar.jpg',
        marques: [[36.8, 13, 13.5, 3.8, '2'], [50.5, 58.3, 16.6, 5.6, '3']],
        text: `
          <p>Fes-ho per a cada peça (cada disseny):</p>
          <ol>
            <li>Clica ${UI('Exportar')} (a dalt a la dreta).</li>
            <li>A ${UI('Incluir')}, deixa marcat ${UI('El diseño completo')}.</li>
            <li>Clica ${UI('.STL')}. Es descarregarà un fitxer.</li>
            <li>Canvia-li el nom a <b>bipla-peca1-el-teu-nom.stl</b> (o <b>peca2</b>) i lliura'l com t'indiqui el professorat.</li>
          </ol>`,
        truc: `El professorat també pot obrir el teu disseny directament des de la classe de Tinkercad.`,
      },
    ],
  },
  // -------------------------------------------------------------------
  {
    titol: 'Imprimeix i fes-lo volar',
    passos: [
      {
        id: 'imprimir',
        titol: 'Configuració d\'impressió',
        text: `
          <p>Això ho prepara normalment el professorat al programa de la impressora (l'<i>slicer</i>):</p>
          <table class="dades">
            <tr><th>Paràmetre</th><th>Valor</th><th>Per què?</th></tr>
            <tr><td>Material</td><td>PLA</td><td>És fàcil d'imprimir i rígid.</td></tr>
            <tr><td>Alçada de capa</td><td><b>0,2 mm</b> (també la 1a capa)</td><td>La pell fa 0,2 mm: ha de ser exactament una capa.</td></tr>
            <tr><td>Farciment</td><td>100 %</td><td>Les parts són tan primes que gairebé no n'hi ha; el morro ha de pesar.</td></tr>
            <tr><td>Suports</td><td>No</td><td>La peça 2 s'imprimeix tal com surt a Tinkercad: pell a la base i muntants cap amunt.</td></tr>
            <tr><td>Vora (<i>brim</i>)</td><td>No</td><td>La pell ja és tota a la base; una vora costaria de treure.</td></tr>
            <tr><td>Primera capa</td><td>Lenta, base neta</td><td>Si la primera capa falla, la pell surt foradada.</td></tr>
          </table>
          <p>Les dues peces sumen uns <b>12 g</b> de PLA (8,5 g la peça 1 i 3,8 g la peça 2).</p>`,
        compte: `La peça 1 fa <b>203 mm</b> d'ample: cal una impressora d'almenys 210 mm. Comprova també que la base estigui ben anivellada.`,
      },
      {
        id: 'muntar',
        titol: 'Munta i equilibra l\'avió',
        text: `
          <ol>
            <li>Desenganxa les peces de la base amb molt de compte (amb una espàtula fina): la pell és molt prima.</li>
            <li><b>Ala de baix:</b> doblega una mica cap amunt les puntes per les osques del llarguer (diedre).</li>
            <li><b>Cua:</b> doblega les puntes cap amunt per les osques fins que quedin verticals: són les <b>derives</b>.</li>
            <li><b>Ala de dalt:</b> doblega-la igual que l'ala de baix. Gira-la i clava el <b>bloc de la cabana</b> al túnel del fuselatge i
              els <b>4 pals</b> als foradets que queden als extrems dels nervis de l'ala de baix. Si ballen, posa-hi una gota de cola.</li>
            <li><b>Centre de gravetat:</b> posa dos dits a sota de les ales, a uns <b>12 mm de la vora de davant</b>.
              L'avió ha de quedar horitzontal. Si cau de cua, enganxa una mica de <b>plastilina</b> al morro; si cau de morro, treu-ne.</li>
          </ol>`,
        truc: `Pots marcar amb un retolador la línia dels 12 mm a sota de l'ala de baix.`,
      },
      {
        id: 'volar',
        titol: 'Proves de vol',
        text: `
          <ol>
            <li>Agafa l'avió pel fuselatge, sota les ales.</li>
            <li>Llança'l <b>suaument i recte</b>, una mica cap avall, com si fos un avió de paper. No el llancis fort!</li>
            <li>Observa què fa i corregeix-ho:</li>
          </ol>
          <table class="dades">
            <tr><th>Què passa?</th><th>Què cal fer?</th></tr>
            <tr><td>Puja, s'atura i cau (fa "ones")</td><td>Afegeix plastilina al morro, o abaixa una mica les pestanyes del timó.</td></tr>
            <tr><td>Cau de morro de seguida</td><td>Treu plastilina, o aixeca una mica les pestanyes del timó de la cua.</td></tr>
            <tr><td>Gira sempre cap a un costat</td><td>Comprova que les ales no estiguin torçades i que les derives estiguin rectes.</td></tr>
            <tr><td>Es tomba de costat</td><td>Doblega una mica més cap amunt les puntes de les ales (diedre).</td></tr>
          </table>`,
        truc: `Les pestanyes del timó són les dues llengüetes que queden entre les ranures de la vora de darrere de la cua.`,
      },
    ],
  },
  // -------------------------------------------------------------------
  {
    titol: 'El teu propi avió',
    passos: [
      {
        id: 'repte',
        titol: 'Repte: dissenya el teu avió',
        text: `
          <p>Ara que saps fer servir Tinkercad, dissenya <b>un avió diferent</b> per a la competició. Pots canviar la forma
          de les ales, posar-ne només una, fer una cua en V, una ala delta… La teva imaginació és el límit!</p>
          <h3>Normes</h3>
          <ul>
            <li>Ha de cabre a la impressora de la classe i imprimir-se <b>sense suports</b>.</li>
            <li>Màxim <b>2 peces</b> i <b>30 g</b> de pes total.</li>
            <li>Ha de tenir <b>ala</b>, <b>morro</b> i <b>cua</b> (estabilitzador i/o deriva).</li>
          </ul>
          <h3>Consells d'enginyeria (els has fet servir al biplà!)</h3>
          <ul>
            <li><b>Pell + nervis:</b> una làmina de 0,2 mm amb nervis d'1 mm és lleugera i rígida alhora.</li>
            <li><b>Centre de gravetat</b> a 1/3 de l'ala, mesurat des de davant. Si no, plastilina al morro.</li>
            <li>La cua ha d'estar a una distància de l'ala de <b>2 o 3 vegades</b> l'amplada (corda) de l'ala.</li>
            <li>Els <b>forats</b> (${UI('Hueco')}) serveixen per retallar, i els <b>grups</b> decideixen què retalla cada forat.</li>
            <li>Ranures i osques permeten <b>doblegar</b> la peça després d'imprimir-la: així pots fer derives o diedre sense suports.</li>
          </ul>`,
        compte: `Abans d'enviar-lo a imprimir, comprova el pes: a Tinkercad no es veu, però el professorat ho pot mirar a l'<i>slicer</i>.`,
      },
      {
        id: 'competicio',
        titol: 'La competició de vol',
        text: `
          <p>Cada avió fa <b>3 llançaments</b> a mà des de la línia de sortida. Es compta el <b>millor</b> de cada prova.</p>
          <table class="dades">
            <tr><th>Prova</th><th>Com es mesura</th><th>Punts</th></tr>
            <tr><td>🏁 Distància</td><td>Metres fins on toca a terra per primera vegada</td><td>1r: 10 · 2n: 8 · 3r: 6 · resta: 3</td></tr>
            <tr><td>⏱️ Temps de vol</td><td>Segons des que el deixes anar fins que toca a terra</td><td>1r: 10 · 2n: 8 · 3r: 6 · resta: 3</td></tr>
            <tr><td>🎯 Precisió</td><td>Aterrar dins d'una diana a 5 m</td><td>Centre: 10 · anell: 5</td></tr>
            <tr><td>🎨 Disseny</td><td>Originalitat i acabat (vota la classe)</td><td>fins a 10</td></tr>
          </table>
          <p>Imprimeix la <a href="fitxa-competicio.html" target="_blank">fitxa de la competició</a> per apuntar els resultats.</p>`,
        truc: `Fes proves de vol abans del dia de la competició i ajusta el centre de gravetat amb plastilina.`,
      },
    ],
  },
];
