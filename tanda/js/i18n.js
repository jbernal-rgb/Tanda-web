(function(){
  /* Castellano (original) -> euskera. Los textos originales se guardan para poder volver. */
  var EU={
    'Saltar al contenido':'Joan edukira',
    'TANDA, inicio':'TANDA, hasiera',
    'Cómo funciona':'Nola dabil','Quedadas':'Topaketak','Comunidad':'Komunitatea','Preguntas':'Galderak',
    'Encuentra tu tanda':'Aurkitu zure tanda',
    'Principal':'Nagusia','Abrir menú':'Ireki menua','Cerrar menú':'Itxi menua',
    'Corre. Conecta. Repite.':'Korri. Konektatu. Errepikatu.',
    'Correr es la excusa. Conectar, el plan.':'Korrika egitea aitzakia da. Konektatzea, plana.',
    'TANDA es una app de running social: encuentras gente con quien salir a correr, te apuntas a quedadas cerca de ti y descubres rutas nuevas. Aquí importa más la compañía que el cronómetro.':'TANDA running sozialeko aplikazio bat da: korrika ateratzeko jendea aurkitzen duzu, zure inguruko topaketetan izena ematen duzu eta ibilbide berriak ezagutzen dituzu. Hemen lagunartea kronometroa baino garrantzitsuagoa da.',
    'Descubre cómo funciona':'Ezagutu nola dabilen',
    'Grupo de corredores junto a la bahía de La Concha, en Donostia':'Korrikalari talde bat Kontxako badiaren ondoan, Donostian',
    'Buena gente. Buenos kilómetros.':'Jende ona. Kilometro onak.',
    'A tu ritmo':'Zure erritmoan','Sin presión':'Presiorik gabe','En compañía':'Lagunartean','Con ganas':'Gogoz',
    'Tu próximo plan empieza con un paso.':'Zure hurrengo plana urrats batekin hasten da.',
    'Encuentra personas con las que correr':'Aurkitu zurekin korrika egingo duen jendea',
    'Descubre quedadas cerca de ti: por la mañana, después del curro o cuando te venga bien.':'Ezagutu zure inguruko topaketak: goizean, lanaren ostean edo zuri ondoen datorrenean.',
    'Elige una tanda que se adapte a ti':'Aukeratu zuri egokitzen zaizun tanda bat',
    'Hay sitio para todos los ritmos, también para el tuyo. Filtra por ciudad, distancia y nivel.':'Erritmo guztientzako tokia dago, baita zurea ere. Iragazi hiriaren, distantziaren eta mailaren arabera.',
    'Disfruta, conoce gente y repite':'Gozatu, ezagutu jendea eta errepikatu',
    'Unos kilómetros, una charla y quizá un café. Lo mejor de la ruta es con quién la compartes.':'Kilometro batzuk, hizketaldi bat eta agian kafe bat. Ibilbidearen onena norekin partekatzen duzun da.',
    'No necesitas una marca personal. Solo ganas de salir y compartir.':'Ez duzu marka pertsonalik behar. Irteteko eta partekatzeko gogoa bakarrik.',
    'Hay una tanda para ti.':'Badago tanda bat zuretzat.',
    'Datos de demostración: las quedadas de esta página son ejemplos y todavía no admiten inscripciones reales.':'Erakusketa-datuak: orri honetako topaketak adibideak dira eta oraindik ez dute benetako izen-ematerik onartzen.',
    'Filtrar quedadas':'Iragazi topaketak',
    'Ciudad':'Hiria','Todas':'Guztiak','Bilbao':'Bilbo',
    'Distancia':'Distantzia','Cualquiera':'Edozein','Hasta 4 km':'4 km arte','Hasta 5 km':'5 km arte','Hasta 6 km':'6 km arte',
    'Nivel':'Maila','Todos':'Guztiak','Para empezar':'Hasteko','Tranquilo':'Lasaia','Todos los ritmos':'Erritmo guztiak',
    'Limpiar':'Garbitu',
    'Ninguna quedada encaja con esos filtros. Prueba a limpiarlos.':'Ez dago iragazki horiei egokitzen zaien topaketarik. Saiatu garbitzen.',
    'Grupo corriendo por Abandoibarra, Bilbao':'Taldea korrika Abandoibarran, Bilbon',
    'Grupo corriendo junto a La Zurriola, Donostia':'Taldea korrika Zurriolaren ondoan, Donostian',
    'Grupo corriendo por Salburua, Vitoria-Gasteiz':'Taldea korrika Salburuan, Vitoria-Gasteizen',
    'Con café al final':'Amaieran kafearekin','Fuera estrés':'Estresari agur','Tu primera tanda':'Zure lehen tanda',
    'Kilómetros y café':'Kilometroak eta kafea',
    'El afterwork que sienta bien':'Ondo egiten duen afterworka',
    'Domingo sin prisa':'Igandea presarik gabe',
    'Sáb, 12 jun · 09:30':'Larunbata, ekainaren 12a · 09:30',
    'Jue, 17 jun · 19:00':'Osteguna, ekainaren 17a · 19:00',
    'Dom, 20 jun · 10:00':'Igandea, ekainaren 20a · 10:00',
    'Bilbao · Abandoibarra':'Bilbo · Abandoibarra',
    'Donostia · La Zurriola':'Donostia · Zurriola',
    'Vitoria-Gasteiz · Salburua':'Vitoria-Gasteiz · Salburua',
    'Ritmo aprox.':'Erritmoa (gutxi gorabehera)',
    'Quedan 6 plazas · 14/20 apuntados':'6 leku geratzen dira · 14/20 izena emanda',
    'Últimas 2 plazas · 18/20 apuntados':'Azken 2 lekuak · 18/20 izena emanda',
    'Completa · lista de espera':'Beteta · itxaron-zerrenda',
    'Consultar tanda':'Kontsultatu tanda',
    'Amigos sentados y riendo después de correr junto a la ría':'Lagunak eserita eta barrez, korrika egin ostean itsasadarraren ondoan',
    'Más que running':'Running baino gehiago',
    'No coleccionamos récords. Coleccionamos buenos ratos.':'Ez ditugu errekorrak biltzen. Une onak biltzen ditugu.',
    'Creemos en los kilómetros que acercan. En saludar a alguien nuevo. En ese «¿repetimos?» al terminar. Da igual si empiezas hoy o si llevas años corriendo: aquí no hay que demostrar nada. Solo ser tú.':'Gertuago jartzen gaituzten kilometroetan sinesten dugu. Jende berriari agur esatean. Amaitzean esaten den «errepikatzen dugu?» horretan. Berdin dio gaur hasi edo urteak daramatzazun korrika egiten: hemen ez dago ezer frogatu beharrik. Zu izatea bakarrik.',
    'Sin piques. Sin prisas. Con gente.':'Pikarik gabe. Presarik gabe. Jendearekin.',
    'Testimonios de ejemplo, ficticios y solo ilustrativos.':'Lekukotasun adibideak, fikziozkoak eta ilustrazio hutsekoak.',
    '«Llegué sin conocer a nadie y me fui con plan para el domingo siguiente.»':'«Inor ezagutu gabe iritsi nintzen eta hurrengo iganderako plana eginda joan nintzen.»',
    '«Por fin un grupo donde nadie mira el reloj.»':'«Azkenean inork erlojuari begiratzen ez dion talde bat.»',
    'Persona ficticia · Bilbao':'Fikziozko pertsona · Bilbo',
    'Persona ficticia · Donostia':'Fikziozko pertsona · Donostia',
    'Preguntas frecuentes':'Ohiko galderak',
    '¿Te queda alguna duda?':'Zalantzaren bat geratzen zaizu?',
    'La primera vez siempre da un poco de cosa. Te lo ponemos fácil.':'Lehen aldian beti ematen du pixka bat. Guk erraztuko dizugu.',
    '¿Qué es TANDA?':'Zer da TANDA?',
    'Una app de running social. Sirve para encontrar gente con la que correr, apuntarte a quedadas y formar parte de una comunidad. Lo importante es la conexión, no las estadísticas.':'Running sozialeko aplikazio bat. Korrika egiteko jendea aurkitzeko, topaketetan izena emateko eta komunitate bateko kide izateko balio du. Garrantzitsuena konexioa da, ez estatistikak.',
    '¿Necesito experiencia para participar?':'Esperientziarik behar al dut parte hartzeko?',
    'No. Hay tandas para empezar, de ritmo tranquilo y para todos los ritmos. Aquí se corre en compañía, no contra el reloj.':'Ez. Hasteko tandak daude, erritmo lasaikoak eta erritmo guztientzakoak. Hemen lagunartean korritzen da, ez erlojuaren kontra.',
    '¿La aplicación es gratuita?':'Aplikazioa doakoa al da?',
    'Todavía no hay información de precios publicada. En cuanto esté definida, la encontrarás aquí.':'Oraindik ez dago prezioen informaziorik argitaratuta. Zehaztu bezain laster, hemen aurkituko duzu.',
    '¿Puedo crear mi propia tanda?':'Nire tanda propioa sor dezaket?',
    'Es una de las ideas centrales de TANDA: proponer una quedada y que se apunte gente. La creación de tandas estará disponible con la app.':'TANDAren ideia nagusietako bat da: topaketa bat proposatu eta jendea apuntatzea. Tandak sortzea aplikazioarekin batera egongo da eskuragarri.',
    '¿Cómo puedo conocer a otros participantes?':'Nola ezagutu ditzaket gainerako parte-hartzaileak?',
    'Corriendo con ellos. Cada quedada es un grupo pequeño, con tiempo para charlar y, si apetece, un café al final.':'Haiekin korrika eginez. Topaketa bakoitza talde txiki bat da, hizketan aritzeko denborarekin eta, gogoa baduzu, amaieran kafe batekin.',
    '¿Qué pasa si no puedo asistir a una quedada?':'Zer gertatzen da topaketa batera joan ezin badut?',
    'No pasa nada. Avisa al grupo con tiempo para que otra persona pueda ocupar tu plaza y apúntate a la siguiente.':'Ez da ezer gertatzen. Abisatu taldeari aurretik, beste norbaitek zure lekua har dezan, eta eman izena hurrengoan.',
    'Tu próxima tanda empieza aquí.':'Zure hurrengo tanda hemen hasten da.',
    'Tu próxima buena compañía está a una tanda de distancia.':'Zure hurrengo lagun onak tanda bat urrun daude.',
    'Descubre la aplicación':'Ezagutu aplikazioa',
    'Running social para conectar personas. Correr es la excusa; conectar, el plan.':'Running soziala pertsonak konektatzeko. Korrika egitea aitzakia da; konektatzea, plana.',
    'Navegación':'Nabigazioa','Pie de página':'Orri-oina',
    'Redes y contacto':'Sareak eta kontaktua',
    'Redes sociales y correo de contacto: próximamente.':'Sare sozialak eta harremanetarako posta elektronikoa: laster.',
    'Avísame del lanzamiento':'Abisatu iezadazu abian jartzean',
    'Tu correo electrónico':'Zure posta elektronikoa',
    'Avisadme':'Abisatu iezadazue',
    '© 2026 TANDA. Correr es mejor en compañía.':'© 2026 TANDA. Korrika hobeto lagunartean.',
    'Privacidad':'Pribatutasuna','Cookies':'Cookieak','Aviso legal':'Lege-oharra',
    'Entendido':'Ulertuta',
    'TANDA · Running social: corre, conecta, repite':'TANDA · Running soziala: korri, konektatu, errepikatu',
    'TANDA es una app de running social para encontrar gente con la que salir a correr, apuntarte a quedadas y formar parte de una comunidad. A tu ritmo, sin presión.':'TANDA running sozialeko aplikazio bat da: korrika ateratzeko jendea aurkitu, topaketetan izena eman eta komunitate bateko kide izateko. Zure erritmoan, presiorik gabe.',
    'TANDA · Corre. Conecta. Repite.':'TANDA · Korri. Konektatu. Errepikatu.',
    'Running social: correr es la excusa, conectar es el plan.':'Running soziala: korrika egitea aitzakia da, konektatzea plana.',
    'Euskara':'Castellano'
  };
  var HTML={'dlg-note':'Hau demostraziozko topaketa bat da: <b>oraindik ezin da lekurik erreserbatu</b>. Izen-emateak aplikazioarekin helduko dira, eta kontu- eta leku-sistema bat beharko dute.'};
  var MSG={
    ok:['Correo válido. De momento no se guarda ni se envía: falta conectar un servicio de envío.','Posta elektronikoa baliozkoa da. Oraingoz ez da gordetzen ez bidaltzen: bidalketa-zerbitzu bat konektatzeko falta da.'],
    bad:['Escribe un correo electrónico válido, por ejemplo nombre@dominio.com.','Idatzi baliozko posta elektroniko bat, adibidez izena@domeinua.com.']
  };
  var ATTRS=['alt','aria-label','content'],KEY='tanda-lang',lang='es',orig=new WeakMap(),origAttr=new WeakMap(),origHtml=new WeakMap();
  function tr(s){var k=s.trim();return EU.hasOwnProperty(k)?s.replace(k,EU[k]):s}
  function T(s){return lang==='eu'?tr(s):s}
  function apply(l){
    lang=l;
    var eu=l==='eu',root=document.body;
    document.documentElement.lang=eu?'eu':'es';
    /* nodos de texto */
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      var p=n.parentNode;if(!n.nodeValue.trim()||p.closest('script,[data-i18n]'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
    var n;while(n=w.nextNode()){
      if(!orig.has(n))orig.set(n,n.nodeValue);
      n.nodeValue=eu?tr(orig.get(n)):orig.get(n);
    }
    /* atributos */
    Array.prototype.forEach.call(document.querySelectorAll('[alt],[aria-label],meta[name=description],meta[property^="og:"]'),function(el){
      ATTRS.forEach(function(a){
        if(!el.hasAttribute(a))return;
        var st=origAttr.get(el)||{};if(!(a in st))st[a]=el.getAttribute(a);origAttr.set(el,st);
        el.setAttribute(a,eu?tr(st[a]):st[a]);
      });
    });
    /* bloques con marcado interno */
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'),function(el){
      if(!origHtml.has(el))origHtml.set(el,el.innerHTML);
      el.innerHTML=eu?HTML[el.dataset.i18n]:origHtml.get(el);
    });
    /* título y datos de las tarjetas */
    if(!document.documentElement.dataset.t)document.documentElement.dataset.t=document.title;
    document.title=T(document.documentElement.dataset.t);
    Array.prototype.forEach.call(document.querySelectorAll('.card'),function(c){
      if(!c.dataset.titleEs)c.dataset.titleEs=c.dataset.title;
      c.dataset.title=T(c.dataset.titleEs);
    });
    /* botón de idioma: ofrece el otro idioma */
    var b=document.getElementById('lang');
    b.setAttribute('lang',eu?'es':'eu');
    b.setAttribute('aria-label',eu?'Ikusi gaztelaniaz · Ver en castellano':'Euskaraz ikusi · Cambiar a euskera');
    b.setAttribute('aria-pressed',eu);
    try{localStorage.setItem(KEY,l)}catch(e){}
    document.dispatchEvent(new CustomEvent('langchange',{detail:l}));
  }
  window.TANDA_I18N={t:T,msg:function(k){return MSG[k][lang==='eu'?1:0]},get lang(){return lang}};
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.getElementById('lang');
    b.addEventListener('click',function(){apply(lang==='eu'?'es':'eu')});
    var s=null;try{s=localStorage.getItem(KEY)}catch(e){}
    if(s==='eu')apply('eu');
  });
})();
