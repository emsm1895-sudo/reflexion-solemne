import{a as e,i as t,n,o as r,r as i,t as a}from"./campanas.DCqMiW0l.js";import{n as o}from"./sala-config.C9h097i7.js";import{t as s}from"./frases.D56j49yk.js";var c=`<div class="panel">
  <div class="cabecera-guia">
    <div>
      <p class="firma">Reflexión Solemne</p>
      <h2 id="titulo-guia">Asistente editorial</h2>
    </div>
    <button type="button" aria-label="Cerrar asistente" title="Cerrar" id="cerrar-guia" class="icono">
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        aria-hidden="true"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      >
        <path d="M6 6l12 12M6 18 18 6"></path>
      </svg>
    </button>
  </div>
  <div class="hilo" id="hilo-guia" tabindex="0" role="region" aria-label="Conversación">
    <div class="entrada-guia">
      <p id="bienvenida-guia"></p>
      <div id="sugerencias-guia" class="atajos">
        <button type="button">Elegir un libro</button>
        <button type="button">Leer 20 páginas</button>
        <button type="button">Precios y fechas</button>
        <button type="button">Contactar al autor</button>
      </div>
    </div>
    <div
      id="respuestas-guia"
      role="log"
      aria-label="Respuestas del asistente"
      aria-live="polite"
      aria-relevant="additions"
    ></div>
  </div>
  <div class="compositor">
    <div id="aviso-voz-guia" hidden>
      <p id="privacidad-guia"></p>
      <div class="aceptar">
        <button type="button" id="permitir-guia">Continuar</button>
        <button type="button" id="cancelar-guia">Cancelar</button>
      </div>
    </div>
    <p role="status" id="estado-guia"></p>
    <div class="herramientas">
      <button id="hablar-guia" type="button" aria-pressed="false">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          stroke-width="1.9"
          stroke-linecap="round"
        >
          <rect x="9" y="2" width="6" height="13" rx="3"></rect>
          <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6"></path>
        </svg>
        <span>Hablar</span>
      </button>
      <button id="oir-guia" type="button" aria-pressed="false">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          stroke-width="1.9"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M11 4 5 9H2v6h3l6 5zM15 8a5.5 5.5 0 0 1 0 8M18 5a9.5 9.5 0 0 1 0 14"></path>
        </svg>
        <span>Oír respuestas</span>
      </button>
      <button
        type="button"
        id="reiniciar-guia"
        title="Borrar conversación"
        aria-label="Borrar conversación"
        class="icono"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M4 5h16M9 5V2h6v3M6 5l1 16h10l1-16M10 10v6m4-6v6"></path>
        </svg>
      </button>
    </div>
    <form id="consulta-guia" autocomplete="off" aria-label="Pregunta al asistente" method="dialog">
      <input
        type="text"
        id="pregunta-guia"
        aria-label="Escribe tu pregunta"
        placeholder="Escribe tu pregunta…"
        maxlength="300"
        enterkeyhint="send"
        required
        autocomplete="off"
      />
      <button type="submit" title="Enviar pregunta" aria-label="Enviar pregunta" class="icono">
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M4 12h16M13 5l7 7-7 7"></path>
        </svg>
      </button>
    </form>
    <div class="pie-guia">
      <a href="/contacto/">Contacto</a>
      <a href="/privacidad/#asistente">Privacidad y voz</a>
    </div>
  </div>
</div>
`,l=`Hola, ¿qué te gustaría encontrar? Puedo ayudarte a elegir un libro, leer una muestra o contactar con el autor.`,u=e=>e.toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[^a-z0-9]+/g,` `).trim(),d=(e,t)=>({etiqueta:e,url:t}),f=d(`Explorar la colección`,`/libros/`),p=d(`Abrir la sala de lectura`,`/sala/`),m=d(`Conocer al autor`,`/autor/`),h=d(`Leer o escuchar el manifiesto`,`/manifiesto/`),g=d(`Guía de lectura`,`/guia/`),_=d(`Escribir por WhatsApp`,`/contacto/`),v=d(`Ver los correos`,`/contacto/#correo`),y=d(`Precios y disponibilidad`,`/tienda/`),b=d(`Calendario de publicaciones`,`/agenda/`),x=e=>`/libros/`+e.slug+`/`,S=e=>d(e.titulo,x(e)),C=e=>d(`Leer o escuchar 20 páginas`,o(e.numero)),w=e=>e.numero>=2&&e.numero<=8,T=e=>d(`Ver en la tienda`,`/tienda/#`+e.slug),E=e=>d(`Pedir aviso por WhatsApp`,`/contacto/?motivo=aviso&obra=`+e.slug),D=(e,t,n={})=>({texto:e,vias:t,contexto:n}),O=[``,`uno`,`dos`,`tres`,`cuatro`,`cinco`,`seis`,`siete`,`ocho`],k=[``,`i`,`ii`,`iii`,`iv`,`v`,`vi`,`vii`,`viii`],A=[``,`primer`,`segund`,`tercer`,`cuart`,`quint`,`sext`,`septim`,`octav`];function j(e){let t=O.findIndex((t,n)=>n>0&&([t,k[n],String(n)].includes(e)||RegExp(`^`+A[n]+`[oa]?$`).test(e)));return t>0?t:void 0}var M={1:[`estampas`,`doce reflexiones`,`pequeno`,`breve`,`corto`],2:[`ines`,`mesa de cortar`,`costura`,`paciencia`,`paz`,`ciencia de la paz`,`estrategia`,`ensayo`,`consecuencias`,`malecon`],3:[`palabras`,`frase`,`conversaciones`],4:[`silencio`,`dignidad`,`callar`],5:[`tiempo`,`tarde`,`horas`],6:[`conciencia`,`honradez`,`conocerme`,`conocerse`],7:[`muerte`,`razones`,`duelo`,`perdida`,`finitud`,`matilde`,`fallecimiento`,`luto`],8:[`tratado`,`fundamentos`,`escritura`,`literatura`,`metodologia`,`filosofia`]};function N(e,t){let n=(t,n)=>D(t,n,{volumen:e.numero}),r=`«`+e.titulo+`»`,i=[T(e),...e.aviso?[E(e)]:[],S(e)];return t===`sinopsis`?n(r+`. `+e.sinopsis,[d(`Ver sinopsis e índice`,x(e)+`#sobre`),...w(e)?[C(e)]:[],T(e)]):t===`leer`?w(e)?n(`Puedes leer 20 páginas de `+r+` con tu clave gratuita. Para oírlas, abre la muestra y pulsa «Escuchar lectura».`,[C(e),S(e)]):n(`El volumen I no tiene una muestra de 20 páginas. Puedes escuchar su sinopsis o elegir una lectura de los volúmenes II al VIII.`,[d(`Escuchar la sinopsis`,x(e)+`#sobre`),p]):t===`aviso`&&e.aviso?n(`Te llevo al aviso de `+r+`. Revisa el texto, marca el permiso y envíalo tú en WhatsApp.`,[E(e),b]):t===`precio`||t===`aviso`?n(r+`. `+e.precios+` `+e.salida+` En la tienda puedes consultar el equivalente en pesos y la disponibilidad.`,i):t===`fecha`?n(r+`. `+e.salida,[...i.slice(0,2),b]):n(r+`, volumen `+e.numero+`. `+e.categoria+(e.paginas?` de `+e.paginas+` páginas`:``)+`. `+e.subtitulo+`.`,[S(e),...w(e)?[C(e)]:[],T(e)])}function P(s,c,S={}){let C=u(s),E=e=>e.test(C),O=c.find(e=>e.numero===S.volumen),k=(e,t)=>D(e,t,{volumen:O?.numero});if(E(/^(hola|buenas|buen(?:os|as) (dias|tardes|noches)|ayuda|que (haces|puedes hacer)|menu|saludos|empezar|que puedo hacer aqui|quien eres|como me ayudas|me puedes ayudar)$/))return k(l,[g,p,y,_]);if(E(/^(muchas )?gracias\b/)&&C.split(` `).length<=3)return k(`Con gusto. ¿Te ayudo a encontrar algo más?`,[f,_]);if(E(/\b(privacidad|datos personales|cookies|proteccion de datos)\b/))return k(`Consulta cómo se tratan tus datos o escribe al responsable de privacidad.`,[d(`Privacidad y datos`,`/privacidad/#datos`),d(`Privacidad del asistente`,`/privacidad/#asistente`)]);if(E(/\b(derechos|copyright|reproducir el texto|autorizacion|permiso de uso|licencia|citar|traduccion)\b/))return k(`Para citar, reproducir o traducir una obra, consulta las condiciones y el correo de derechos.`,[d(`Derechos de autor`,`/privacidad/#derechos`),v]);let A=E(/\b(feria|viernes negro|black friday|navidad|199|ofertas?|paquete|promocion\w*|descuentos?|coleccion (?:completa|impresa|entera)|todos los libros juntos)\b/)||E(/\b(coleccion|(?:ocho|8|todos los) libros|(?:ocho|8) volumenes)\b/)&&E(/cuesta|precio|valor|vale|compr|pedir|cuanto cuesta|adquir|junto|aviso|baja/);if(A&&E(/\b(baja|cancelar|anular|dejar de recibir)\b/))return k(`Puedes cancelar el aviso de la oferta con «BAJA COLECCIÓN» por WhatsApp.`,[d(`Cancelar el aviso de la colección`,`/contacto/?motivo=baja-coleccion`)]);if(E(/\b(baja|cancelar|anular|dejar de recibir)\b/)&&E(/aviso|alerta|suscrip|notifica|novedad/))return k(`Abre la cancelación, selecciona el título y envía el mensaje en WhatsApp.`,[d(`Cancelar un aviso`,`/contacto/?motivo=baja`)]);if(E(/\b(eliminar|borrar|cerrar|dar de baja|cancelar|salir)\b/)&&E(/cuenta|sesion|sala|registro/))return k(`En la sala puedes cerrar la sesión. Para borrar tu cuenta y tus avances, abre «Mi cuenta» y confirma «Eliminar cuenta».`,[p,d(`Datos de la sala`,`/privacidad/#sala-privada`)]);if(E(/\b(clave|contrasena|registro|cuenta|registr\w+|iniciar sesion|inicio de sesion|acceder|ingresar|perdi mi acceso|entrar a la sala)\b/))return E(/perd|recuper|olvid|no (?:tengo|encuentro|recuerdo)/)?k(`La clave privada se muestra una sola vez. Si no la conservas, puedes crear otra cuenta. Las páginas anteriores seguirán asociadas a la cuenta original.`,[p,_]):k(`En la sala, acepta la información de privacidad y pulsa «Crear clave gratis». Guárdala para entrar desde otro dispositivo. Si ya la tienes, introdúcela en «Volver a la lectura».`,[p,d(`Privacidad de la sala`,`/privacidad/#sala-privada`)]);if(A){let o=d(`Ver la colección en la tienda`,r);if(i()>n)return k(`Las promociones de 2027 han terminado. Consulta las ediciones en la tienda.`,[y,_]);let s=d(`Pedir un aviso de la oferta`,`/contacto/?motivo=coleccion`),c=a.map(t=>t.nombre+`, `+e(t)).join(`. `);return k(`Los ocho libros en tapa blanda por `+t+` en venta directa en República Dominicana, según existencias. Fechas de 2027. `+c+`. La entrega se cotiza aparte. Consulta la tienda para ver el equivalente en pesos y si puedes pedirlos por WhatsApp.`,E(/avis|alerta|notific/)?[s,o]:[o,s,d(`Calendario de ofertas`,`/agenda/#ofertas`)])}if(E(/\b(prensa|periodista|entrevist\w*|rese[nñ]a\w*|foto\w*|retrato|portadas|medios)\b/))return k(`En Prensa puedes descargar la biografía, el retrato y las portadas, o proponer una entrevista.`,[d(`Material de prensa`,`/prensa/`),d(`Proponer entrevista`,`/contacto/?motivo=prensa`)]);if(E(/\b(evento\w*|actividades|talleres|conferencia\w*|encuentros|un encuentro|al encuentro|club de lectura|presentacion|invit\w*|charla\w*)\b/))return k(`Consulta la agenda o propón al autor un encuentro con lectores.`,[d(`Encuentros`,`/agenda/#encuentros`),d(`Proponer encuentro`,`/contacto/?motivo=encuentro`)]);if(E(/\b(rss|boletin|novedades|noticias|suscrib\w*)\b/))return k(`Puedes seguir las novedades por RSS o solicitar un aviso para una obra concreta.`,[d(`Novedades y avisos`,`/agenda/#avisos`),d(`Pedir un aviso`,`/contacto/?motivo=aviso`)]);if(E(/\b(manifiest\w*|estilo literario|que (?:es|significa) (?:la )?reflexion solemne|de que se trata (?:la )?reflexion solemne)\b/))return k(`El manifiesto presenta la propuesta literaria de Eduardo Manuel Sánchez Minaya. Puedes leerlo, escucharlo o descargarlo sin registrarte.`,[h,d(`Abrir el PDF`,`/assets/manifiesto.pdf`)]);if(E(/\b(tamano|tipografia|letras?|agrandar|aumentar|interlineado|modo oscuro|noche|sepia|accesibilidad|contraste)\b/))return k(`En el manifiesto y las muestras, abre «Opciones de lectura» para ajustar fondo, letra, tamaño e interlineado.`,[h,p,d(`Ajustes de lectura`,`/privacidad/#lectura-local`)]);let P=function(e,t){let n=t.find(t=>e.includes(u(t.titulo))||e.includes(u(t.subtitulo)));if(n)return[n];let r=e.split(` `),i=j(e)||r.map((e,t)=>{if(/^(volumen|vol|libro|tomo|numero|obra|el|la|del)$/.test(e))return j(r[t+1]||``);if(/^(libro|volumen|tomo|obra)$/.test(r[t+1])||/^(?:[1-8]|ii{1,2}|iv|vi{1,3})$/.test(e))return j(e)}).find(Boolean);if(i)return t.filter(e=>e.numero===i);let a=t=>t.includes(` `)?e.includes(t):r.some(e=>function(e,t){if(e===t)return!0;if(Math.min(e.length,t.length)<5||Math.abs(e.length-t.length)>1)return!1;let n=0;for(;e[n]===t[n];)n++;return e.length===t.length?e.slice(n+1)===t.slice(n+1)||e[n]===t[n+1]&&e[n+1]===t[n]&&e.slice(n+2)===t.slice(n+2):e.length>t.length?e.slice(n+1)===t.slice(n):e.slice(n)===t.slice(n+1)}(t,e));if(e.includes(`ajedrez`)&&e.includes(`vida`))return t.filter(t=>t.numero===(e.indexOf(`vida`)<e.indexOf(`ajedrez`)?2:1));let o=t.filter(e=>M[e.numero]?.some(a));if(o.length)return o;let s=t.filter(e=>e.temas.some(e=>u(e).split(` `).some(e=>e.length>3&&a(e))));return s.length?s:t.filter(e=>a(u(e.categoria))||e.categoria===`Novela`&&a(`novelas`))}(C,c),F=P.length?P.length===1?P[0]:void 0:O,I=E(/\b(aviso\w*|avisa\w*|alerta|notifi\w*|me avisen|recordatorio|avis\w* cuando)\b/);if(!I&&!E(/\b(correo|email|mensaje|enviar|envio una consulta)\b/)&&E(/\b(envio\w*|transferencia|banco|pagos?|entrega\w*|factura|domicilio|pedidos?|ejemplar(?:es)?|existencias|envian|comprar en rd|ventas? en rd|pedir en rd|santo domingo|comprar en republica dominicana)\b/))return k(`Consulta las existencias en la tienda antes de solicitar un ejemplar en República Dominicana. La entrega se cotiza aparte. No compartas datos bancarios aquí.`,[d(`Pedidos nacionales`,`/tienda/#rd`),...F?[T(F)]:[],d(`Consultar al autor`,`/contacto/?motivo=consulta`+(F?`&obra=`+F.slug:``))]);if(!I&&E(/\b(contact\w*|whats?\s?(?:app|ap)|wasap|guasap|wsp|telefono|numero de contacto|atencion personalizada|humano|alguien|persona real|correo\w*|email|e mail|mensaje|escribirle|hablar con|escribir (?:a |al )(?:autor|eduardo|escritor)|comunic\w*|correspondencia|atencion al cliente|editorial|colaborar|soporte)\b/)){let e=E(/correo|email|e mail|editorial|colaborar/),t=d(`Correspondencia del autor`,`/autor/#correspondencia`);return e&&E(/\b(autor|eduardo|escritor)\b/)?k(`En Correspondencia tienes el correo del autor. También puedes escribirle por WhatsApp.`,[t,_,v]):k(`Puedes escribir a Eduardo Manuel Sánchez Minaya. Elige el canal y revisa tu mensaje antes de enviarlo.`,[...e?[v,_]:[_,v],d(`Correspondencia del autor`,`/autor/#correspondencia`)])}if(E(/\b(libros|obras|titulos) (?:de|del) (?:este )?(?:autor|eduardo|escritor)\b/)&&!P.length)return k(`La colección de Eduardo Manuel Sánchez Minaya reúne ocho obras. ¿Buscas una novela, un ensayo o el tratado?`,[f,g,m]);if(E(/\b(autor|eduardo|biografia|quien (?:lo )?escribio|escritor)\b/))return k(`Eduardo Manuel Sánchez Minaya es un escritor, abogado dominicano y profesor de ajedrez. Aquí puedes conocer su trayectoria y escribirle.`,[m,d(`Correspondencia`,`/autor/#correspondencia`),_]);if(E(/\b(inicio|portada principal|pagina principal|volver al inicio|home)\b/)&&!E(/sesion/))return k(`Te llevo a la página principal de Reflexión Solemne.`,[d(`Ir al inicio`,`/`),f]);if(E(/\b(pdf|epub|descargar|descarga|bajar libros?)\b/))return k(`El manifiesto está disponible en PDF. Para explorar los libros puedes leer una muestra en la sala o consultar las ediciones en la tienda.`,[d(`Abrir el PDF del manifiesto`,`/assets/manifiesto.pdf`),p,y]);if(E(/\b(ajedrez y vida|partida que se interrumpio|articulo|nota de ajedrez)\b/))return k(`La nota «La partida que se interrumpió» conecta el ajedrez con la experiencia cotidiana.`,[d(`Leer la nota`,`/ajedrez-y-vida/`),g]);let L=E(/\b(escuch\w*|o[iy]r\w*|narrad\w*|narracion|audio\w*|voz|dictado|microfono)\b/);if(L&&!P.length&&(E(/funciona|ayuda|problema|no se|no puedo|activ\w*|narrador|dictado|microfono|como uso/)||!F&&!E(/muestra|paginas|libro|sala|capitulo|volumen|lectura previa/)))return k(`Pulsa «Escuchar» en la página o en la muestra. En «Voz y ritmo» elige una voz en español y su velocidad. Para dictarme una pregunta, usa «Hablar» si está disponible.`,[h,p,d(`Ayuda con la voz`,`/privacidad/#voz`)]);if(E(/\b(guia|empiezo|orientame|recomienda\w*|recomiendas|sugiere\w*|recomendacion|elegir|empezar|comenzar|primera vez|que (?:puedo )?leer|por donde)\b/)&&!P.length)return k(`¿Qué tema te interesa? Puedes decirme, por ejemplo, «el duelo» o «la paciencia». La guía también propone cuatro rutas de lectura.`,[g,f,h]);if(E(/\b(catalogo|coleccion|lista de libros|todos los libros|cuantos libros|cuales son los libros)\b/)&&!P.length&&!E(/precio|calendario|tienda|venta|comprar/))return D(`La colección reúne `+c.length+` obras. ¿Buscas un tema o un título en particular?`,[f,g,p]);let R=E(/\b(sinopsis|resu[mn]en|de que (?:se )?(?:va|trata|tratan|habla)|cuentame (?:de|sobre)|argumento|de que se trata)\b/)?`sinopsis`:I?`aviso`:E(/\b(precios?|costo\w*|costar\w*|cuanto (cuesta\w*|valen?|sale\w*|es|por el)|a como|valor|vale|cuestan?|tienda|compra\w*|compro|compre|ventas?|amazon|kindle|adquir\w*|tapa blanda|impreso|papel|disponib\w*|pesos|dolares|cambio|moneda|rd|ebook|preventa)\b/)?`precio`:E(/\b(fechas?|cuando|calendario|agenda|publica\w*|lanzamiento\w*|salida|sale|saldra)\b/)?`fecha`:L||E(/\b(muestras?|sala|leer|lectura previa|adelanto\w*|extracto\w*|capitulo\w*|20 paginas|veinte paginas|prologo|retomar|seguir leyendo|leerlo|prueba)\b/)?`leer`:E(/\b(ficha|sinopsis|resumen|de que (?:va|trata)|paginas|indice|contenido)\b/)?`ficha`:void 0,z=R||S.pendiente||`ficha`;if(!P.length&&E(/\b(?:volumen|libro|tomo) (?:numero )?(?:[09]|\d{2,}|nueve|diez|ix|x)\b/))return D(`Hay ocho volúmenes. ¿Qué título te gustaría consultar?`,[f,g]);if(P.length>1){let e=z===`leer`?P.filter(w):P;return e.length===1?N(e[0],z):D(`Encontré varias obras. ¿Cuál te interesa? Puedes decirme el número de volumen.`,e.map(e=>d(e.numero+`. `+e.titulo,z===`leer`?o(e.numero):z===`precio`?`/tienda/#`+e.slug:x(e))),{pendiente:z})}return F&&(P.length||R||E(/^(ese|este|ese libro|si|el mismo)$/))?N(F,z):R===`leer`?D(`La sala ofrece 20 páginas de cada volumen del II al VIII. Puedes leerlas o escucharlas con una clave gratuita. ¿Qué libro te interesa?`,[p,f,h],{pendiente:`leer`}):R===`precio`?D(`En la tienda verás los precios de Kindle y tapa blanda, el equivalente en pesos dominicanos y la disponibilidad. ¿Qué título o volumen buscas?`,[y,b,d(`Entregas en RD`,`/tienda/#rd`)],{pendiente:`precio`}):R===`sinopsis`?D(`¿De qué libro te gustaría conocer el argumento? Puedes decirme el título o el número de volumen.`,[f,g],{pendiente:`sinopsis`}):R===`fecha`?D(`El calendario reúne las fechas previstas de los ocho libros. Dime un título para consultar su fecha.`,[b,y],{pendiente:`fecha`}):R===`aviso`?D(`¿De qué libro quieres recibir un aviso? Dime el título o el volumen, o elígelo en el formulario.`,[d(`Solicitar aviso`,`/contacto/?motivo=aviso`),b],{pendiente:`aviso`}):E(/\b(libros?|titulos?|obras?)\b/)?D(`Puedes buscar por título o por tema. ¿Qué te interesa leer?`,[f,g]):k(`No he identificado esa consulta. ¿Puedes decirme el título o el tema con otras palabras? También puedes preguntar al autor.`,[_,v,f])}async function F(e,t){await new Promise((t,n)=>{let r=document.createElement(`link`);r.rel=`stylesheet`,r.href=e.dataset.estilos,r.onload=()=>t(),r.onerror=()=>{r.remove(),n(Error(`Estilos del asistente no disponibles`))},document.head.append(r)});let n=new DOMParser().parseFromString(c,`text/html`).body;e.replaceChildren(...n.children),e.setAttribute(`aria-labelledby`,`titulo-guia`),e.setAttribute(`aria-describedby`,`bienvenida-guia`);let r=document.getElementById(`abrir-guia`),i=e.querySelector(`#pregunta-guia`),a=e.querySelector(`#respuestas-guia`),o=e.querySelector(`#hilo-guia`),d=e.querySelector(`#bienvenida-guia`),f=e.querySelector(`#consulta-guia`),p=e.querySelector(`#sugerencias-guia`),m=()=>function(e,t){return{volumen:e.find(e=>t.pathname===x(e)||t.pathname===`/sala/`&&t.searchParams.get(`volumen`)===String(e.numero)||t.pathname===`/tienda/`&&t.hash===`#`+e.slug||t.pathname===`/contacto/`&&t.searchParams.get(`obra`)===e.slug)?.numero}}(t,new URL(location.href)),h=m(),g=[],_=l,v=function(e,t,n){let r=t=>e.querySelector(`#`+t),i=r(`hablar-guia`),a=r(`oir-guia`),o=r(`estado-guia`),c=r(`aviso-voz-guia`),l=r(`permitir-guia`),u=r(`cancelar-guia`),d=window,f=d.SpeechRecognition||d.webkitSpeechRecognition,p=window.speechSynthesis,m=!!(p&&window.SpeechSynthesisUtterance),h,g,_=0,v,y=!1,b=!1,x=!1,S=null,C=e=>{o.textContent=e},w=()=>p?.getVoices().filter(e=>e.localService&&/^es(?:$|[-_])/i.test(e.lang)).sort((e,t)=>Number(/^es[-_]DO/i.test(t.lang))-Number(/^es[-_]DO/i.test(e.lang)))[0],T=(e,t,n)=>{e.setAttribute(`aria-pressed`,String(t)),e.querySelector(`span`).textContent=n};function E(e){y=e,T(a,e,e?`Silenciar`:`Oír respuestas`)}function D(){_++,v&&(v=void 0,p.cancel())}function O(e=!0){clearTimeout(g);let t=h;if(h=void 0,T(i,!1,`Hablar`),e&&t)try{t.abort()}catch{}}function k(){S=null,c.hidden=!0}function A(e){S=e,r(`privacidad-guia`).textContent=e===`dictar`?`Tu navegador podría enviar el audio a su proveedor para transcribirlo. El sitio no guarda grabaciones. Evita dictar datos privados.`:`Tu dispositivo podría enviar la respuesta del asistente a su proveedor de voz para leerla.`,l.textContent=e===`dictar`?`Permitir y hablar`:`Permitir y escuchar`,c.hidden=!1,l.focus()}function j(t){if(D(),!e.open||!y||!m||h)return;let n=w();if(!n&&!x){E(!1),A(`leer`);return}document.dispatchEvent(new Event(`voz:pausar`));let r=s(t.replace(/US\$(\d+)\.(\d\d)/g,`$1 dólares con $2 centavos`).replace(/·/g,`,`)),i=++_;function a(){_===i&&(v=void 0,E(!1),C(`Tu dispositivo no pudo reproducir la voz. Puedes leer la respuesta o instalar una voz en español.`))}function o(){if(i!==_||!e.open)return;let t=r.shift();if(!t){v=void 0;return}let s=new SpeechSynthesisUtterance(t);v=s,s.lang=n?.lang||`es-DO`,n&&(s.voice=n),s.onend=o,s.onerror=a;try{p.speak(s)}catch{a()}}o()}function M(){if(f&&e.open){D(),O(),document.dispatchEvent(new Event(`voz:pausar`));try{let n=new f;h=n,n.lang=`es-DO`,n.continuous=!1,n.interimResults=!1,n.maxAlternatives=1,n.onresult=r=>{if(h!==n||!e.open)return;let i=r.results[0]?.[0]?.transcript?.trim();O(),i?(C(``),t(i.slice(0,300))):C(`No entendí la pregunta. Prueba otra vez o escríbela.`)},n.onerror=e=>{h===n&&(O(!1),C({"not-allowed":`El micrófono está bloqueado. Revisa el permiso del navegador o escribe tu pregunta.`,"service-not-allowed":`El navegador ha bloqueado el dictado. Puedes usar el teclado.`,"audio-capture":`No se encontró un micrófono disponible. Puedes escribir tu pregunta.`,"language-not-supported":`No hay dictado en español en este dispositivo. Prueba el micrófono del teclado.`,network:`No se pudo conectar con el servicio de dictado. Puedes usar el teclado.`}[e.error]||`No te oí. Vuelve a pulsar «Hablar» o escribe tu pregunta.`))},n.onend=()=>{h===n&&(O(!1),C(`Terminó la escucha. Prueba otra vez o escribe tu pregunta.`))},T(i,!0,`Cancelar`),C(`Te escucho…`),n.start(),g=window.setTimeout(()=>{h===n&&(O(),C(`Se ha apagado el micrófono. Pulsa «Hablar» para intentarlo de nuevo.`))},2e4)}catch{O(),C(`El dictado no está disponible ahora. Puedes escribir tu pregunta.`)}}}function N(){D(),O(),k(),C(``)}return i.addEventListener(`click`,()=>{h?(N(),C(`Micrófono apagado.`)):(N(),f?b?M():A(`dictar`):C(`El navegador no ofrece dictado. Puedes usar el micrófono de tu teclado o escribir.`))}),a.addEventListener(`click`,()=>{N(),m?(E(!y),y&&j(n())):C(`La voz no está disponible en este navegador. Las respuestas aparecen en pantalla.`)}),l.addEventListener(`click`,()=>{let e=S;k(),e===`dictar`?(b=!0,i.focus(),m&&E(!0),M()):e===`leer`&&(x=!0,a.focus(),E(!0),j(n()))}),u.addEventListener(`click`,()=>{let e=S===`dictar`?i:a;k(),e.focus()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&e.open&&(N(),E(!1))}),{reiniciar:function(){D(),O(),k(),C(``),E(!1),b=x=!1},preparar:N,decir:j}}(e,C,()=>_),y=e=>{let t=document.createElement(`p`);return t.textContent=e,t};function b(){v.reiniciar(),a.replaceChildren(),i.value=``,h=m(),g=[],_=l,d.textContent=l,o.scrollTop=0}function S(){e.open&&e.close(),b()}function C(n){let r=n.trim().slice(0,300);if(!e.open||!r)return;v.preparar(),i.value=``;let s=function(e,t){let n=u(e).match(/^(?:(?:abre|abrir|ir a|elige|elegir|visitar|llevame a) )?(?:la )?(?:opcion (\w+)|(\w+) opcion)$/);if(!n)return;let r=j(n[1]||n[2]);return r?t[r-1]:void 0}(r,g);if(s){S(),location.assign(s.url);return}let c=/\b(?:[a-z2-9]{4}[ -]?){8}\b|\b(?:\d[ -]?){13,19}\b/i.test(r),l=c?{texto:`Por tu privacidad, no incluyas claves ni datos bancarios. Puedes entrar con tu clave en la sala de lectura.`,vias:[{etiqueta:`Abrir la sala de lectura`,url:`/sala/`}],contexto:{}}:P(r,t,h);h=l.contexto,g=l.vias,_=[l.texto,...g.map((e,t)=>`Opción `+(t+1)+`. `+e.etiqueta+`.`)].join(` `),(`SpeechRecognition`in window||`webkitSpeechRecognition`in window)&&(_+=` Para seguir un enlace, pulsa Hablar y di, por ejemplo, abrir opción uno.`);let d=document.createElement(`div`);d.className=`turno`;let f=y(c?`Consulta privada`:r);f.className=`pregunta`;let p=y(l.texto);p.className=`respuesta`;let m=document.createElement(`div`);m.className=`rutas`;for(let e of g){let t=document.createElement(`a`);t.href=e.url,t.textContent=e.etiqueta,m.append(t)}d.append(f,p,m),a.append(d),a.childElementCount>10&&a.firstElementChild?.remove();let b=d.getBoundingClientRect().top-o.getBoundingClientRect().top;o.scrollTop+=b-12,v.decir(_)}e.querySelector(`#cerrar-guia`).addEventListener(`click`,S),e.querySelector(`#reiniciar-guia`).addEventListener(`click`,()=>{b(),e.querySelector(`#cerrar-guia`).focus()}),e.addEventListener(`cancel`,e=>{e.preventDefault(),S()}),e.addEventListener(`click`,t=>{t.target===e&&S(),t.target instanceof Element&&t.target.closest(`a`)&&(v.reiniciar(),setTimeout(S,0))}),e.addEventListener(`close`,()=>{e.open||(b(),r.focus({preventScroll:!0}))}),p.addEventListener(`click`,e=>{e.target instanceof HTMLButtonElement&&C(e.target.innerText)}),f.addEventListener(`submit`,e=>{e.preventDefault(),i.value.trim()?C(i.value):i.focus()}),window.addEventListener(`pagehide`,S);let w=()=>{if(!e.open||!window.visualViewport)return;let t=window.visualViewport;t.scale===1&&(e.style.setProperty(`--alto-visible`,t.height+`px`),e.style.setProperty(`--teclado`,Math.max(0,innerHeight-t.height-t.offsetTop)+`px`))};return window.visualViewport?.addEventListener(`resize`,w),window.visualViewport?.addEventListener(`scroll`,w),()=>{b(),e.showModal(),w(),matchMedia(`(pointer: fine) and (min-width: 760px)`).matches&&i.focus({preventScroll:!0})}}export{F as iniciar};