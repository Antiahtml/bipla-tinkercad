// =====================================================================
//  CONTINGUT DE LA GUIA
//  Cada pas té: id, titol, text (HTML), i opcionalment:
//    img     -> captura de pantalla (carpeta img/)
//    marques -> rectangles vermells sobre la captura: [x%, y%, amplada%, alçada%, "etiqueta"]
//    valors  -> mesures que cal escriure: [["Longitud","36"], ...]
//    truc / compte -> caixes verdes / vermelles
//  Per afegir o canviar un pas, edita només aquest fitxer.
// =====================================================================
const K = (t) => `<kbd>${t}</kbd>`;
const UI = (t) => `<span class="ui">${t}</span>`;
const CTRL = K('Ctrl');

const SECCIONS = [
  // -------------------------------------------------------------------
  {
    titol: 'Comencem',
    passos: [
      {
        id: 'inici',
        titol: 'Què farem?',
        visor: true,
        text: `
          <p>Dissenyaràs amb <b>Tinkercad</b> aquest <b>biplà planador</b> (un avió amb dues ales), l'imprimirem en 3D i
          després el faràs volar. Quan acabis, dissenyaràs <b>el teu propi avió</b> per a la competició de vol de la classe.</p>
          <p>El biplà té <b>dues peces</b>:</p>
          <ul>
            <li><b style="color:#f08a24">Peça 1 – el cos</b>: ala de baix, fuselatge, morro, cua i 4 encaixos.</li>
            <li><b style="color:#1f6fd1">Peça 2 – l'ala de dalt</b>: amb 4 muntants (pals) que es claven als encaixos.</li>
          </ul>`,
        despres: `
          <div class="box info"><strong>Com fer servir aquesta guia</strong>
          Posa aquesta guia i Tinkercad <b>una al costat de l'altra</b> a la pantalla. Fes cada pas, comprova que la teva
          pantalla s'assembla a la captura i prem <b>Següent →</b>. Els requadres vermells numerats t'indiquen on has de clicar.
          Pots clicar una captura per veure-la més gran.</div>
          <p>Necessitaràs uns <b>50 minuts</b> per dissenyar l'avió. Si no acabes, Tinkercad desa el disseny tot sol i el
          pròxim dia continues per on ho havies deixat.</p>`,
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
            <li><b>Botons de vista:</b> 🏠 vista inicial, ajustar-ho tot, apropar ${UI('+')}, allunyar ${UI('−')}.</li>
            <li><b>Pla de treball.</b> És on construïm. Cada quadradet fa 1 mm i els quadres grans, 10 mm.</li>
            <li><b>Formes bàsiques.</b> Les peces que arrossegarem al pla de treball.</li>
            <li><b>Barra d'eines:</b> copiar, enganxar, duplicar, esborrar, desfer… i també ${UI('Agrupar')} i ${UI('Alinear')}.</li>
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
            <li>Escriu <b>Biplà - el teu nom</b> (per exemple <i>Biplà - Laia</i>) i prem ${K('Enter')}.</li>
          </ol>`,
      },
    ],
  },
  // -------------------------------------------------------------------
  {
    titol: 'Peça 1: el cos',
    passos: [
      {
        id: 'ala-cub',
        titol: 'Arrossega un cub',
        img: 'img/04-cub-nou.jpg',
        marques: [[77.8, 43, 7.8, 11.8, '1'], [28, 47, 8, 12, '2']],
        text: `
          <ol>
            <li>A ${UI('Formas básicas')}, agafa el ${UI('Cubo')} vermell.</li>
            <li>Arrossega'l i deixa'l a la part de davant del pla de treball.</li>
          </ol>
          <p>Aquest cub es convertirà en l'<b>ala de baix</b>.</p>`,
      },
      {
        id: 'ala-mides',
        titol: 'L\'ala de baix: canvia les mides',
        valors: [['Longitud', '36'], ['Anchura', '180'], ['Altura', '0.6']],
        img: 'img/05-propietats.jpg',
        marques: [[55.5, 55.3, 18.5, 21.8, '1']],
        peu: 'El panell de propietats apareix quan selecciones una forma.',
        text: `
          <p>Amb el cub seleccionat, mira el panell de la dreta. Si està plegat, clica la fletxeta ${UI('⌃')} per obrir-lo.
          A baix de tot hi ha les mides en mil·límetres:</p>
          <ul>
            <li>${UI('Longitud')}: de davant a darrere.</li>
            <li>${UI('Anchura')}: d'esquerra a dreta.</li>
            <li>${UI('Altura')}: el gruix (de baix a dalt).</li>
          </ul>
          <p>Clica cada número, escriu el valor nou i prem ${K('Enter')}.</p>`,
        despres: `
          <figure class="shot"><img src="img/06-ala-inferior.jpg" alt="Ala de 180 per 36 per 0,6 mm">
          <div class="mk" style="left:55.5%;top:55.3%;width:18.5%;height:21.8%"><span>✓</span></div>
          <figcaption>Ja tens l'ala: 180 mm d'envergadura, 36 mm de corda i 0,6 mm de gruix.</figcaption></figure>`,
        compte: `Escriu els decimals amb <b>punt</b>: <b>0.6</b> (no 0,6). L'ala ha de ser molt fina perquè l'avió sigui lleuger.`,
      },
      {
        id: 'vista-superior',
        titol: 'Mira des de dalt',
        img: 'img/07-fuselatge.jpg',
        marques: [[2.4, 16.4, 5.8, 9.8, '1']],
        text: `
          <p>Per col·locar les peces és molt més fàcil mirar l'avió <b>des de dalt</b>, com si fos un plànol.</p>
          <ol><li>Clica la cara ${UI('SUPERIOR')} del cub de vista.</li></ol>
          <p>A partir d'ara treballarem amb aquesta vista. El davant de l'avió (el morro) quedarà a <b>baix</b> de la pantalla.</p>`,
        truc: `Si la vista es gira o et perds, clica la caseta 🏠 i després torna a clicar ${UI('SUPERIOR')}.`,
      },
      {
        id: 'fuselatge',
        titol: 'El fuselatge',
        valors: [['Longitud', '145'], ['Anchura', '4'], ['Altura', '3']],
        img: 'img/07-fuselatge.jpg',
        marques: [[55.5, 55.3, 18.5, 21.8, '1'], [37.5, 13.5, 3.6, 47, '2']],
        text: `
          <p>El fuselatge és el pal llarg que uneix el morro, les ales i la cua.</p>
          <ol>
            <li>Arrossega un altre ${UI('Cubo')} i deixa'l de manera que la seva punta de davant quedi <b>a sobre de l'ala</b>.</li>
            <li>Canvia-li les mides com al pas anterior.</li>
          </ol>
          <p>No et preocupis si no queda ben col·locat: al pas següent l'alinearem.</p>`,
      },
      {
        id: 'alinear',
        titol: 'Alinea el fuselatge amb l\'ala',
        img: 'img/08-alinear-controladors.jpg',
        marques: [[52.6, 6.3, 4.4, 6.4, '2'], [20.5, 64, 37.5, 5.5, '3'], [17.6, 37, 3.6, 28.5, '4']],
        text: `
          <ol>
            <li>Clica el fuselatge. Després mantén premuda ${K('⇧ Maj')} i clica l'ala. Ara totes dues formes estan seleccionades.</li>
            <li>Clica ${UI('Alinear')} a la barra d'eines (o prem la tecla ${K('L')}).</li>
            <li>Apareixen uns <b>punts negres</b>. La <b>fila</b> de punts (horitzontal) alinea d'esquerra a dreta: esquerra · centre · dreta.</li>
            <li>La <b>columna</b> de punts (vertical) alinea de davant a darrere: el de <b>dalt</b> és darrere, el del mig és el centre i el de <b>baix</b> és davant.</li>
          </ol>`,
        despres: `
          <figure class="shot"><img src="img/09-alinear-centre.jpg" alt="Previsualització de l'alineació al centre">
          <div class="mk" style="left:37%;top:64%;width:4.4%;height:5.8%"><span>5</span></div>
          <figcaption>5. Clica el punt del <b>centre de la fila</b>: el fuselatge es posa al mig de l'ala. Quan hi passes el ratolí, veus en taronja on anirà.</figcaption></figure>
          <figure class="shot"><img src="img/10-alinear-davant.jpg" alt="Previsualització de l'alineació al davant">
          <div class="mk" style="left:17.3%;top:60.3%;width:4.4%;height:5.8%"><span>6</span></div>
          <figcaption>6. Clica el punt <b>de baix de la columna</b>: el davant del fuselatge queda igualat amb el davant de l'ala.</figcaption></figure>
          <div class="box info"><strong>⭐ Regla d'or d'Alinear</strong>Alinear deixa quieta la forma <b>més gran</b> i hi porta la petita.
          Per això, abans d'alinear, deixa sempre la peça nova <b>a sobre</b> de la peça de referència. Si alguna cosa es mou
          malament, prem ${CTRL} + ${K('Z')} per desfer.</div>`,
      },
      {
        id: 'fuselatge-endavant',
        titol: 'Avança el fuselatge 40 mm',
        img: 'img/11-fuselatge-endavant.jpg',
        marques: [[36.8, 70.5, 4, 6, '✓']],
        text: `
          <p>El fuselatge ha de sortir <b>40 mm per davant</b> de l'ala, per poder-hi posar el morro. El mourem amb el teclat,
          que és molt precís:</p>
          <ol>
            <li>Clica en un lloc buit per deseleccionar i després clica <b>només el fuselatge</b>.</li>
            <li>Prem ${K('⇧ Maj')} + ${K('↓')} <b>4 vegades</b>.</li>
          </ol>
          <table class="dades">
            <tr><th>Tecles</th><th>Moviment</th></tr>
            <tr><td>${K('↑')} ${K('↓')} ${K('←')} ${K('→')}</td><td>1 mm cada vegada</td></tr>
            <tr><td>${K('⇧ Maj')} + fletxa</td><td>10 mm cada vegada</td></tr>
          </table>`,
        compte: `Compta bé les vegades! 4 × 10 mm = 40 mm.`,
      },
      {
        id: 'morro',
        titol: 'El morro',
        valors: [['Radio', '3'], ['Longitud', '40'], ['Anchura', '20'], ['Altura', '8']],
        img: 'img/13-morro-centre.jpg',
        marques: [[37, 29.5, 4, 5.5, '3']],
        peu: 'Pas 3: el morro ja és al centre (punt del centre de la fila).',
        text: `
          <p>El morro és la part més pesada: fa que l'avió vagi recte i no caigui de cua.</p>
          <ol>
            <li>Arrossega un ${UI('Cubo')} i deixa'l <b>a sobre del fuselatge, darrere de l'ala</b> (així podrem alinear-lo bé).</li>
            <li>Posa-li les mides. El ${UI('Radio')} arrodoneix les vores: així el morro no té punxes.</li>
            <li>Selecciona el morro i l'<b>ala</b> → ${UI('Alinear')} → punt del <b>centre de la fila</b>.</li>
            <li>Selecciona el morro i el <b>fuselatge</b> → ${UI('Alinear')} → punt <b>de baix de la columna</b> (davant).</li>
            <li>Selecciona <b>només el morro</b> i prem ${K('⇧ Maj')} + ${K('↓')} <b>2 vegades</b> (20 mm endavant).</li>
          </ol>`,
        despres: `
          <figure class="shot"><img src="img/14-morro-davant.jpg" alt="Previsualització del morro alineat al davant">
          <div class="mk" style="left:41.3%;top:72.2%;width:4.4%;height:5.8%"><span>4</span></div>
          <figcaption>Pas 4: el morro anirà al davant del fuselatge (en taronja).</figcaption></figure>
          <figure class="shot"><img src="img/15-morro-fet.jpg" alt="Morro col·locat">
          <div class="mk" style="left:36.3%;top:67.5%;width:5%;height:13.5%"><span>5</span></div>
          <figcaption>Pas 5: el morro surt 20 mm per davant del fuselatge. 🎯</figcaption></figure>`,
      },
      {
        id: 'estabilitzador',
        titol: 'L\'estabilitzador (la cua)',
        valors: [['Longitud', '25'], ['Anchura', '90'], ['Altura', '0.6']],
        img: 'img/16-estabilitzador.jpg',
        marques: [[55.5, 55.3, 18.5, 21.8, '2'], [32, 34.5, 18.5, 9, '1']],
        text: `
          <p>L'estabilitzador és la petita ala de la cua. Evita que l'avió faci tombarelles.</p>
          <ol>
            <li>Arrossega un ${UI('Cubo')} i deixa'l a sobre del fuselatge, entre l'ala i el final.</li>
            <li>Posa-li les mides.</li>
            <li>Selecciona l'estabilitzador i l'<b>ala</b> → ${UI('Alinear')} → punt del <b>centre de la fila</b>.</li>
            <li>Selecciona l'estabilitzador i el <b>fuselatge</b> → ${UI('Alinear')} → punt <b>de dalt de la columna</b> (darrere).</li>
          </ol>`,
        despres: `
          <figure class="shot"><img src="img/17-estabilitzador-alineat.jpg" alt="Estabilitzador alineat al darrere">
          <div class="mk" style="left:48%;top:28.5%;width:4%;height:5.5%"><span>4</span></div>
          <figcaption>L'estabilitzador queda centrat i al final del fuselatge.</figcaption></figure>`,
      },
      {
        id: 'derives',
        titol: 'Les derives',
        valors: [['Longitud', '25'], ['Anchura', '1'], ['Altura', '25']],
        img: 'img/18-derives.jpg',
        marques: [[28.6, 27, 3, 11.5, '1'], [46.8, 27, 3, 11.5, '2']],
        text: `
          <p>Les derives són les dues "aletes" verticals de la cua. Fan que l'avió no giri cap als costats.</p>
          <ol>
            <li>Arrossega un ${UI('Cubo')} a sobre de l'estabilitzador, a la part esquerra, i posa-li les mides (és una làmina dreta).</li>
            <li>Deriva + <b>estabilitzador</b> → ${UI('Alinear')} → punt <b>esquerre de la fila</b>.</li>
            <li>Deriva + <b>fuselatge</b> → ${UI('Alinear')} → punt <b>de dalt de la columna</b> (darrere).</li>
            <li>Selecciona només la deriva i prem ${CTRL} + ${K('D')} per <b>duplicar-la</b>. La còpia apareix just a sobre de l'original.</li>
            <li>Còpia + <b>estabilitzador</b> → ${UI('Alinear')} → punt <b>dret de la fila</b>.</li>
          </ol>`,
        truc: `${CTRL} + ${K('D')} fa una còpia exacta al mateix lloc. És molt útil per fer peces repetides.`,
      },
      {
        id: 'encaix',
        titol: 'Fes un encaix (amb un forat)',
        valors: [['Cub gran', '8 × 8 × 4'], ['Cub forat', '4.4 × 4.4 × 4']],
        img: 'img/19-encaix-hueco.jpg',
        marques: [[65.5, 21, 8, 13, '3'], [55.5, 55.3, 18.5, 21.8, '2'], [22.5, 76, 10, 6.5, '1']],
        text: `
          <p>Els encaixos són 4 tubets on es clavaran els muntants de l'ala de dalt. Per fer un tub, posarem un
          <b>forat</b> dins d'un cub. Fes-ho en un <b>racó lliure</b> del pla de treball:</p>
          <ol>
            <li>Arrossega un ${UI('Cubo')} i posa-li ${UI('Longitud')} 8, ${UI('Anchura')} 8, ${UI('Altura')} 4.
              Al costat, arrossega'n un altre i posa-li 4.4, 4.4 i 4.</li>
            <li>Comprova les mides al panell.</li>
            <li>Amb el cub petit seleccionat, clica ${UI('Hueco')}: es torna transparent i ratllat. Ara és un <b>forat</b>.</li>
            <li>Selecciona tots dos cubs → ${UI('Alinear')} → punt del <b>centre de la fila</b> i punt del <b>centre de la columna</b>.</li>
            <li>Amb tots dos encara seleccionats, clica ${UI('Agrupar')} (o ${CTRL} + ${K('G')}).</li>
          </ol>`,
        despres: `
          <figure class="shot"><img src="img/20-encaix-alineat.jpg" alt="Forat centrat dins del cub">
          <figcaption>Pas 4: el forat queda just al mig del cub (aquí la vista està apropada amb la roda del ratolí).</figcaption></figure>
          <figure class="shot"><img src="img/21-encaix-agrupat.jpg" alt="Encaix agrupat">
          <div class="mk" style="left:32.5%;top:47%;width:12%;height:18%"><span>5</span></div>
          <figcaption>Pas 5: un cop agrupat, el forat "es menja" el cub i tens un tub quadrat.</figcaption></figure>`,
        compte: `Agrupa l'encaix <b>abans</b> d'ajuntar-lo a l'ala. Si no, el forat també foradaria l'ala.`,
      },
      {
        id: 'encaixos',
        titol: 'Col·loca els 4 encaixos',
        img: 'img/22-encaix-cantonada.jpg',
        marques: [[14.5, 60.5, 3.5, 5, '2']],
        peu: 'Pas 2: el tub a la cantonada de davant a l\'esquerra de l\'ala.',
        text: `
          <p>Ara posarem el tub a <b>30 mm de la punta</b> de l'ala i en farem 4 còpies.</p>
          <ol>
            <li>Selecciona el tub clicant <b>la seva vora</b> (si cliques al forat no el selecciones!) i porta'l <b>a sobre de l'ala</b>,
              a la part esquerra (arrossegant-lo o amb les fletxes).</li>
            <li>Tub + ala → ${UI('Alinear')} → punt <b>esquerre de la fila</b> i punt <b>de baix de la columna</b>.</li>
            <li>Selecciona <b>només el tub</b> i mou-lo: ${K('⇧ Maj')}+${K('→')} 2 vegades i ${K('→')} 6 vegades (26 mm a la dreta)
              i ${K('↑')} 5 vegades (5 mm enrere).</li>
            <li>${CTRL} + ${K('D')} i ${K('⇧ Maj')}+${K('→')} <b>12 vegades</b>: la còpia va a l'altra banda de l'ala (120 mm).</li>
            <li>Clica en un <b>lloc buit</b>. Selecciona els 2 tubs (${K('⇧ Maj')} + clic), ${CTRL} + ${K('D')} i
              ${K('⇧ Maj')}+${K('↑')} 1 vegada i ${K('↑')} 8 vegades (18 mm enrere).</li>
          </ol>`,
        despres: `
          <figure class="shot"><img src="img/23-encaix-mogut.jpg" alt="Tub mogut 26 mm a la dreta i 5 mm enrere">
          <div class="mk" style="left:21.5%;top:58.5%;width:3%;height:4.5%"><span>3</span></div>
          <figcaption>Pas 3: el tub ja és a 30 mm de la punta de l'ala.</figcaption></figure>
          <figure class="shot"><img src="img/24-encaixos-4.jpg" alt="Els quatre encaixos">
          <div class="mk" style="left:25.5%;top:51.5%;width:3.5%;height:5%"><span>1</span></div>
          <div class="mk" style="left:49.3%;top:51.5%;width:3.5%;height:5%"><span>2</span></div>
          <div class="mk" style="left:25.5%;top:57%;width:3.5%;height:5%"><span>3</span></div>
          <div class="mk" style="left:49.3%;top:57%;width:3.5%;height:5%"><span>4</span></div>
          <figcaption>Han de quedar 4 tubs formant un rectangle, igual de separats de les dues puntes de l'ala.</figcaption></figure>`,
        compte: `<b>Duplicar i repetir:</b> si després de ${CTRL} + ${K('D')} i moure la còpia tornes a prémer ${CTRL} + ${K('D')}
          sense clicar abans en un lloc buit, Tinkercad <b>repeteix l'últim moviment</b> i la còpia surt desplaçada. Per això, al pas 5,
          clica primer en un lloc buit. Si una còpia surt on no toca, prem ${CTRL} + ${K('Z')}.`,
      },
      {
        id: 'agrupa-1',
        titol: 'Agrupa la peça 1',
        img: 'img/26-peca1.jpg',
        peu: 'La peça 1 acabada, de color taronja.',
        text: `
          <ol>
            <li>Prem ${CTRL} + ${K('A')} per seleccionar-ho tot.</li>
            <li>Clica ${UI('Agrupar')} (o ${CTRL} + ${K('G')}). Totes les formes es fusionen en una sola peça.</li>
            <li>Per canviar el color, clica el cercle de color de ${UI('Sólido')} i tria'n un.</li>
          </ol>
          <p>🎉 <b>La peça 1 ja està acabada!</b> Gira la vista per veure-la en 3D.</p>`,
        despres: `
          <figure class="shot"><img src="img/25-color.jpg" alt="Selector de colors">
          <div class="mk" style="left:44.5%;top:51%;width:3.6%;height:5.6%"><span>3</span></div>
          <figcaption>Pas 3: el selector de colors.</figcaption></figure>`,
      },
    ],
  },
  // -------------------------------------------------------------------
  {
    titol: 'Peça 2: l\'ala de dalt',
    passos: [
      {
        id: 'ala-superior',
        titol: 'L\'ala de dalt',
        valors: [['Longitud', '36'], ['Anchura', '180'], ['Altura', '0.6']],
        img: 'img/27-ala-superior.jpg',
        marques: [[55.5, 55.3, 18.5, 21.8, '2'], [13.5, 87, 35.5, 12, '1']],
        text: `
          <p>L'ala de dalt és igual que la de baix, però s'imprimeix a part.</p>
          <ol>
            <li>Arrossega un ${UI('Cubo')} <b>davant del morro</b>, fora del pla de treball (no passa res).</li>
            <li>Posa-li les mides de l'ala.</li>
          </ol>`,
        truc: `Si no hi veus prou, allunya la vista amb el botó ${UI('−')} o la roda del ratolí.`,
      },
      {
        id: 'muntants',
        titol: 'Els 4 muntants',
        valors: [['Longitud', '4'], ['Anchura', '4'], ['Altura', '22']],
        img: 'img/28-muntant.jpg',
        marques: [[55.5, 55.3, 18.5, 21.8, '1'], [29, 81.5, 3.5, 5.5, '1']],
        text: `
          <p>Els muntants són els pals que aguanten l'ala de dalt. Van <b>al mateix lloc</b> que els encaixos.</p>
          <ol>
            <li>Arrossega un ${UI('Cubo')} a sobre de l'ala nova i posa-li les mides (és un pal de 22 mm d'alt).</li>
            <li>Pal + ala → ${UI('Alinear')} → punt <b>esquerre de la fila</b> i punt <b>de baix de la columna</b>.</li>
            <li>Selecciona només el pal: ${K('⇧ Maj')}+${K('→')} 2 vegades i ${K('→')} 8 vegades (28 mm), i ${K('↑')} 7 vegades (7 mm).</li>
            <li>${CTRL} + ${K('D')} i ${K('⇧ Maj')}+${K('→')} 12 vegades.</li>
            <li>Clica en un <b>lloc buit</b>. Selecciona els 2 pals, ${CTRL} + ${K('D')} i ${K('⇧ Maj')}+${K('↑')} 1 vegada i ${K('↑')} 8 vegades.</li>
          </ol>`,
        despres: `
          <figure class="shot"><img src="img/29-muntants-4.jpg" alt="Els quatre muntants a l'ala de dalt">
          <div class="mk" style="left:29%;top:80%;width:3%;height:4.5%"><span>1</span></div>
          <div class="mk" style="left:46.5%;top:80%;width:3%;height:4.5%"><span>2</span></div>
          <div class="mk" style="left:29%;top:85%;width:3%;height:4.5%"><span>3</span></div>
          <div class="mk" style="left:46.5%;top:85%;width:3%;height:4.5%"><span>4</span></div>
          <figcaption>Els 4 muntants fan el mateix rectangle que els encaixos de l'ala de baix.</figcaption></figure>`,
        truc: `Els números s'assemblen als dels encaixos: el pal fa 4 mm i l'encaix 8 mm, per això el movem 2 mm més (28 en lloc de 26 i 7 en lloc de 5).`,
      },
      {
        id: 'agrupa-2',
        titol: 'Agrupa la peça 2',
        img: 'img/30-peca2.jpg',
        peu: 'Les dues peces acabades: el cos (taronja) i l\'ala de dalt (blau).',
        text: `
          <ol>
            <li>Selecciona l'ala de dalt i els 4 muntants: arrossega un requadre al seu voltant començant en un lloc buit.</li>
            <li>${UI('Agrupar')} (${CTRL} + ${K('G')}) i tria un altre color.</li>
          </ol>
          <p>Els muntants queden cap amunt: així s'imprimeixen sense suports. Quan l'avió estigui imprès, giraràs
          aquesta ala i clavaràs els muntants als encaixos.</p>`,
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
        img: 'img/31-vista-3d.jpg',
        text: `
          <p>Clica la caseta 🏠 i gira la vista per revisar-ho tot:</p>
          <table class="dades">
            <tr><th>Peça</th><th>Forma</th><th>Longitud</th><th>Anchura</th><th>Altura</th></tr>
            <tr><td>Ala de baix</td><td>Cubo</td><td>36</td><td>180</td><td>0.6</td></tr>
            <tr><td>Fuselatge</td><td>Cubo</td><td>145</td><td>4</td><td>3</td></tr>
            <tr><td>Morro (Radio 3)</td><td>Cubo</td><td>40</td><td>20</td><td>8</td></tr>
            <tr><td>Estabilitzador</td><td>Cubo</td><td>25</td><td>90</td><td>0.6</td></tr>
            <tr><td>Derives (×2)</td><td>Cubo</td><td>25</td><td>1</td><td>25</td></tr>
            <tr><td>Encaixos (×4)</td><td>Cubo + Cubo hueco</td><td>8 / 4.4</td><td>8 / 4.4</td><td>4</td></tr>
            <tr><td>Ala de dalt</td><td>Cubo</td><td>36</td><td>180</td><td>0.6</td></tr>
            <tr><td>Muntants (×4)</td><td>Cubo</td><td>4</td><td>4</td><td>22</td></tr>
          </table>`,
      },
      {
        id: 'exporta',
        titol: 'Exporta per imprimir',
        img: 'img/32-exportar.jpg',
        marques: [[36.8, 13, 13.5, 3.8, '2'], [50.5, 58.3, 16.6, 5.6, '3']],
        text: `
          <ol>
            <li>Clica ${UI('Exportar')} (a dalt a la dreta).</li>
            <li>A ${UI('Incluir')}, deixa marcat ${UI('El diseño completo')}.</li>
            <li>Clica ${UI('.STL')}. Es descarregarà un fitxer.</li>
            <li>Canvia-li el nom a <b>bipla-el-teu-nom.stl</b> i lliura'l com t'indiqui el professorat.</li>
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
            <tr><td>Alçada de capa</td><td>0,2 mm</td><td>Així l'ala de 0,6 mm són exactament 3 capes.</td></tr>
            <tr><td>Farciment (<i>infill</i>)</td><td><b>100 %</b></td><td>El morro ha de pesar per equilibrar l'avió.</td></tr>
            <tr><td>Suports</td><td>No</td><td>Les dues peces s'imprimeixen planes.</td></tr>
            <tr><td>Vora (<i>brim</i>)</td><td>Opcional</td><td>Ajuda que les ales no es despeguin.</td></tr>
          </table>
          <p>L'avió sencer pesa uns <b>25 g</b> de PLA i triga aproximadament <b>1 hora</b> a imprimir-se.</p>`,
        compte: `Les ales fan 180 mm: comprova que caben a la impressora. En una impressora de 180 × 180 mm, posa l'avió en diagonal.`,
      },
      {
        id: 'muntar',
        titol: 'Munta i equilibra l\'avió',
        img: 'img/inspiracio-bipla.webp',
        peu: 'Un biplà planador imprès en 3D (model d\'inspiració).',
        text: `
          <ol>
            <li>Treu les peces de la impressora amb compte i treu-ne la vora si n'hi ha.</li>
            <li>Gira l'ala de dalt i clava els 4 muntants als 4 encaixos. Si ballen, posa-hi una gota de cola.</li>
            <li><b>Centre de gravetat:</b> posa dos dits a sota de les ales, a uns <b>12 mm de la vora de davant</b>.
              L'avió ha de quedar horitzontal.</li>
            <li>Si cau de cua, enganxa una mica de <b>plastilina</b> al morro. Si cau de morro, treu-ne.</li>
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
            <tr><td>Puja, s'atura i cau (fa "ones")</td><td>Afegeix plastilina al morro.</td></tr>
            <tr><td>Cau de morro de seguida</td><td>Treu plastilina del morro.</td></tr>
            <tr><td>Gira sempre cap a un costat</td><td>Comprova que les ales i les derives estiguin rectes.</td></tr>
            <tr><td>Es tomba de costat</td><td>Doblega una mica cap amunt les puntes de les ales (diedre).</td></tr>
          </table>`,
        truc: `Per doblegar les puntes, escalfa-les uns segons amb un assecador de cabells (amb un adult) i aixeca-les uns 10 mm.`,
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
            <li>Ha de cabre en un requadre de <b>180 × 180 mm</b> i imprimir-se <b>sense suports</b>.</li>
            <li>Màxim <b>2 peces</b> i <b>30 g</b> de pes total.</li>
            <li>Ha de tenir <b>ala</b>, <b>morro</b> i <b>cua</b> (estabilitzador i/o deriva).</li>
            <li>Gruix mínim de les parts fines: <b>0,6 mm</b>.</li>
          </ul>
          <h3>Consells d'enginyeria</h3>
          <ul>
            <li><b>Centre de gravetat</b> a 1/3 de l'ala, mesurat des de davant. Si no, plastilina al morro.</li>
            <li>La cua (estabilitzador) ha de ser més o menys <b>1/4 de la superfície</b> de l'ala.</li>
            <li>La cua ha d'estar a una distància de l'ala de <b>2 o 3 vegades</b> l'amplada (corda) de l'ala.</li>
            <li>Ales <b>fines i lleugeres</b>: 0,6 mm. Un nervi (una tira de 1–2 mm) les fa més rígides.</li>
            <li>Prova formes noves: ${UI('Cuña')} (falca) per fer puntes inclinades, ${UI('Hueco')} per retallar.</li>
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
