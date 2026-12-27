import{n as e}from"./sala-config.C9h097i7.js";import{t}from"./frases.D56j49yk.js";var n=`<div class="panel">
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
`,r=`Hola, ¿qué te gustaría encontrar? Puedo ayudarte a elegir un libro, leer una muestra o contactar con el autor.`,i=e=>e.toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[^a-z0-9]+/g,` `).trim(),a=(e,t)=>({etiqueta:e,url:t}),o=a(`Explorar la colección`,`/libros/`),s=a(`Abrir la sala de lectura`,`/sala/`),c=a(`Conocer al autor`,`/autor/`),l=a(`Leer o escuchar el manifiesto`,`/manifiesto/`),u=a(`Guía de lectura`,`/guia/`),d=a(`Escribir por WhatsApp`,`/contacto/`),f=a(`Ver los correos`,`/contacto/#correo`),p=a(`Precios y disponibilidad`,`/tienda/`),m=a(`Calendario de publicaciones`,`/agenda/`),h=e=>`/libros/`+e.slug+`/`,g=e=>a(e.titulo,h(e)),_=t=>a(`Leer o escuchar 20 páginas`,e(t.numero)),v=e=>e.numero>=2&&e.numero<=8,y=e=>a(`Ver en la tienda`,`/tienda/#`+e.slug),b=e=>a(`Pedir aviso por WhatsApp`,`/contacto/?motivo=aviso&obra=`+e.slug),x=(e,t,n={})=>({texto:e,vias:t,contexto:n}),S=[``,`uno`,`dos`,`tres`,`cuatro`,`cinco`,`seis`,`siete`,`ocho`],C=[``,`i`,`ii`,`iii`,`iv`,`v`,`vi`,`vii`,`viii`],w=[``,`primer`,`segund`,`tercer`,`cuart`,`quint`,`sext`,`septim`,`octav`];function T(e){let t=S.findIndex((t,n)=>n>0&&([t,C[n],String(n)].includes(e)||RegExp(`^`+w[n]+`[oa]?$`).test(e)));return t>0?t:void 0}var E={1:[`estampas`,`doce reflexiones`,`pequeno`,`breve`,`corto`],2:[`ines`,`mesa de cortar`,`costura`,`paciencia`,`paz`,`ciencia de la paz`,`estrategia`,`ensayo`,`consecuencias`,`malecon`],3:[`palabras`,`frase`,`conversaciones`],4:[`silencio`,`dignidad`,`callar`],5:[`tiempo`,`tarde`,`horas`],6:[`conciencia`,`honradez`,`conocerme`,`conocerse`],7:[`muerte`,`razones`,`duelo`,`perdida`,`finitud`,`matilde`,`fallecimiento`,`luto`],8:[`tratado`,`fundamentos`,`escritura`,`literatura`,`metodologia`,`filosofia`]};function D(e,t){let n=(t,n)=>x(t,n,{volumen:e.numero}),r=`«`+e.titulo+`»`,i=[y(e),...e.aviso?[b(e)]:[],g(e)];return t===`sinopsis`?n(r+`. `+e.sinopsis,[a(`Ver sinopsis e índice`,h(e)+`#sobre`),...v(e)?[_(e)]:[],y(e)]):t===`leer`?v(e)?n(`Puedes leer 20 páginas de `+r+` con tu clave gratuita. Para oírlas, abre la muestra y pulsa «Escuchar lectura».`,[_(e),g(e)]):n(`El volumen I no tiene una muestra de 20 páginas. Puedes escuchar su sinopsis o elegir una lectura de los volúmenes II al VIII.`,[a(`Escuchar la sinopsis`,h(e)+`#sobre`),s]):t===`aviso`&&e.aviso?n(`Te llevo al aviso de `+r+`. Revisa el texto, marca el permiso y envíalo tú en WhatsApp.`,[b(e),m]):t===`precio`||t===`aviso`?n(r+`. `+e.precios+` `+e.salida+` En la tienda puedes consultar el equivalente en pesos y la disponibilidad.`,i):t===`fecha`?n(r+`. `+e.salida,[...i.slice(0,2),m]):n(r+`, volumen `+e.numero+`. `+e.categoria+(e.paginas?` de `+e.paginas+` páginas`:``)+`. `+e.subtitulo+`.`,[g(e),...v(e)?[_(e)]:[],y(e)])}function O(t,n,g={}){let _=i(t),b=e=>e.test(_),S=n.find(e=>e.numero===g.volumen),C=(e,t)=>x(e,t,{volumen:S?.numero});if(b(/^(hola|buenas|buen(?:os|as) (dias|tardes|noches)|ayuda|que (haces|puedes hacer)|menu|saludos|empezar|que puedo hacer aqui|quien eres|como me ayudas|me puedes ayudar)$/))return C(r,[u,s,p,d]);if(b(/^(muchas )?gracias\b/)&&_.split(` `).length<=3)return C(`Con gusto. ¿Te ayudo a encontrar algo más?`,[o,d]);if(b(/\b(privacidad|datos personales|cookies|proteccion de datos)\b/))return C(`Consulta cómo se tratan tus datos o escribe al responsable de privacidad.`,[a(`Privacidad y datos`,`/privacidad/#datos`),a(`Privacidad del asistente`,`/privacidad/#asistente`)]);if(b(/\b(derechos|copyright|reproducir el texto|autorizacion|permiso de uso|licencia|citar|traduccion)\b/))return C(`Para citar, reproducir o traducir una obra, consulta las condiciones y el correo de derechos.`,[a(`Derechos de autor`,`/privacidad/#derechos`),f]);if(b(/\b(baja|cancelar|anular|dejar de recibir)\b/)&&b(/aviso|alerta|suscrip|notifica|novedad/))return C(`Abre la cancelación, selecciona el título y envía el mensaje en WhatsApp.`,[a(`Cancelar un aviso`,`/contacto/?motivo=baja`)]);if(b(/\b(eliminar|borrar|cerrar|dar de baja|cancelar|salir)\b/)&&b(/cuenta|sesion|sala|registro/))return C(`En la sala puedes cerrar la sesión. Para borrar tu cuenta y tus avances, abre «Mi cuenta» y confirma «Eliminar cuenta».`,[s,a(`Datos de la sala`,`/privacidad/#sala-privada`)]);if(b(/\b(clave|contrasena|registro|cuenta|registr\w+|iniciar sesion|inicio de sesion|acceder|ingresar|perdi mi acceso|entrar a la sala)\b/))return b(/perd|recuper|olvid|no (?:tengo|encuentro|recuerdo)/)?C(`La clave privada se muestra una sola vez. Si no la conservas, puedes crear otra cuenta. Las páginas anteriores seguirán asociadas a la cuenta original.`,[s,d]):C(`En la sala, acepta la información de privacidad y pulsa «Crear clave gratis». Guárdala para entrar desde otro dispositivo. Si ya la tienes, introdúcela en «Volver a la lectura».`,[s,a(`Privacidad de la sala`,`/privacidad/#sala-privada`)]);if(b(/\b(prensa|periodista|entrevist\w*|rese[nñ]a\w*|foto\w*|retrato|portadas|medios)\b/))return C(`En Prensa puedes descargar la biografía, el retrato y las portadas, o proponer una entrevista.`,[a(`Material de prensa`,`/prensa/`),a(`Proponer entrevista`,`/contacto/?motivo=prensa`)]);if(b(/\b(evento\w*|feria|actividades|talleres|conferencia\w*|encuentros|un encuentro|al encuentro|club de lectura|presentacion|invit\w*|charla\w*)\b/))return C(`Consulta la agenda o propón al autor un encuentro con lectores.`,[a(`Encuentros`,`/agenda/#encuentros`),a(`Proponer encuentro`,`/contacto/?motivo=encuentro`)]);if(b(/\b(rss|boletin|novedades|noticias|suscrib\w*)\b/))return C(`Puedes seguir las novedades por RSS o solicitar un aviso para una obra concreta.`,[a(`Novedades y avisos`,`/agenda/#avisos`),a(`Pedir un aviso`,`/contacto/?motivo=aviso`)]);if(b(/\b(manifiest\w*|estilo literario|que (?:es|significa) (?:la )?reflexion solemne|de que se trata (?:la )?reflexion solemne)\b/))return C(`El manifiesto presenta la propuesta literaria de Eduardo Manuel Sánchez Minaya. Puedes leerlo, escucharlo o descargarlo sin registrarte.`,[l,a(`Abrir el PDF`,`/assets/manifiesto.pdf`)]);if(b(/\b(tamano|tipografia|letras?|agrandar|aumentar|interlineado|modo oscuro|noche|sepia|accesibilidad|contraste)\b/))return C(`En el manifiesto y las muestras, abre «Opciones de lectura» para ajustar fondo, letra, tamaño e interlineado.`,[l,s,a(`Ajustes de lectura`,`/privacidad/#lectura-local`)]);let w=function(e,t){let n=t.find(t=>e.includes(i(t.titulo))||e.includes(i(t.subtitulo)));if(n)return[n];let r=e.split(` `),a=T(e)||r.map((e,t)=>{if(/^(volumen|vol|libro|tomo|numero|obra|el|la|del)$/.test(e))return T(r[t+1]||``);if(/^(libro|volumen|tomo|obra)$/.test(r[t+1])||/^(?:[1-8]|ii{1,2}|iv|vi{1,3})$/.test(e))return T(e)}).find(Boolean);if(a)return t.filter(e=>e.numero===a);let o=t=>t.includes(` `)?e.includes(t):r.some(e=>function(e,t){if(e===t)return!0;if(Math.min(e.length,t.length)<5||Math.abs(e.length-t.length)>1)return!1;let n=0;for(;e[n]===t[n];)n++;return e.length===t.length?e.slice(n+1)===t.slice(n+1)||e[n]===t[n+1]&&e[n+1]===t[n]&&e.slice(n+2)===t.slice(n+2):e.length>t.length?e.slice(n+1)===t.slice(n):e.slice(n)===t.slice(n+1)}(t,e));if(e.includes(`ajedrez`)&&e.includes(`vida`))return t.filter(t=>t.numero===(e.indexOf(`vida`)<e.indexOf(`ajedrez`)?2:1));let s=t.filter(e=>E[e.numero]?.some(o));if(s.length)return s;let c=t.filter(e=>e.temas.some(e=>i(e).split(` `).some(e=>e.length>3&&o(e))));return c.length?c:t.filter(e=>o(i(e.categoria))||e.categoria===`Novela`&&o(`novelas`))}(_,n),O=w.length?w.length===1?w[0]:void 0:S,k=b(/\b(aviso\w*|avisa\w*|alerta|notifi\w*|me avisen|recordatorio|avis\w* cuando)\b/);if(!k&&!b(/\b(correo|email|mensaje|enviar|envio una consulta)\b/)&&b(/\b(envio\w*|transferencia|banco|pagos?|entrega\w*|factura|domicilio|pedidos?|ejemplar(?:es)?|existencias|envian|comprar en rd|ventas? en rd|pedir en rd|santo domingo|comprar en republica dominicana)\b/))return C(`Consulta las existencias en la tienda antes de solicitar un ejemplar en República Dominicana. La entrega se cotiza aparte. No compartas datos bancarios aquí.`,[a(`Pedidos nacionales`,`/tienda/#rd`),...O?[y(O)]:[],a(`Consultar al autor`,`/contacto/?motivo=consulta`+(O?`&obra=`+O.slug:``))]);if(!k&&b(/\b(contact\w*|whats?\s?(?:app|ap)|wasap|guasap|wsp|telefono|numero de contacto|atencion personalizada|humano|alguien|persona real|correo\w*|email|e mail|mensaje|escribirle|hablar con|escribir (?:a |al )(?:autor|eduardo|escritor)|comunic\w*|correspondencia|atencion al cliente|editorial|colaborar|soporte)\b/)){let e=b(/correo|email|e mail|editorial|colaborar/),t=a(`Correspondencia del autor`,`/autor/#correspondencia`);return e&&b(/\b(autor|eduardo|escritor)\b/)?C(`En Correspondencia tienes el correo del autor. También puedes escribirle por WhatsApp.`,[t,d,f]):C(`Puedes escribir a Eduardo Manuel Sánchez Minaya. Elige el canal y revisa tu mensaje antes de enviarlo.`,[...e?[f,d]:[d,f],a(`Correspondencia del autor`,`/autor/#correspondencia`)])}if(b(/\b(libros|obras|titulos) (?:de|del) (?:este )?(?:autor|eduardo|escritor)\b/)&&!w.length)return C(`La colección de Eduardo Manuel Sánchez Minaya reúne ocho obras. ¿Buscas una novela, un ensayo o el tratado?`,[o,u,c]);if(b(/\b(autor|eduardo|biografia|quien (?:lo )?escribio|escritor)\b/))return C(`Eduardo Manuel Sánchez Minaya es un escritor, abogado dominicano y profesor de ajedrez. Aquí puedes conocer su trayectoria y escribirle.`,[c,a(`Correspondencia`,`/autor/#correspondencia`),d]);if(b(/\b(inicio|portada principal|pagina principal|volver al inicio|home)\b/)&&!b(/sesion/))return C(`Te llevo a la página principal de Reflexión Solemne.`,[a(`Ir al inicio`,`/`),o]);if(b(/\b(pdf|epub|descargar|descarga|bajar libros?)\b/))return C(`El manifiesto está disponible en PDF. Para explorar los libros puedes leer una muestra en la sala o consultar las ediciones en la tienda.`,[a(`Abrir el PDF del manifiesto`,`/assets/manifiesto.pdf`),s,p]);if(b(/\b(ajedrez y vida|partida que se interrumpio|articulo|nota de ajedrez)\b/))return C(`La nota «La partida que se interrumpió» conecta el ajedrez con la experiencia cotidiana.`,[a(`Leer la nota`,`/ajedrez-y-vida/`),u]);let A=b(/\b(escuch\w*|o[iy]r\w*|narrad\w*|narracion|audio\w*|voz|dictado|microfono)\b/);if(A&&!w.length&&(b(/funciona|ayuda|problema|no se|no puedo|activ\w*|narrador|dictado|microfono|como uso/)||!O&&!b(/muestra|paginas|libro|sala|capitulo|volumen|lectura previa/)))return C(`Pulsa «Escuchar» en la página o en la muestra. En «Voz y ritmo» elige una voz en español y su velocidad. Para dictarme una pregunta, usa «Hablar» si está disponible.`,[l,s,a(`Ayuda con la voz`,`/privacidad/#voz`)]);if(b(/\b(guia|empiezo|orientame|recomienda\w*|recomiendas|sugiere\w*|recomendacion|elegir|empezar|comenzar|primera vez|que (?:puedo )?leer|por donde)\b/)&&!w.length)return C(`¿Qué tema te interesa? Puedes decirme, por ejemplo, «el duelo» o «la paciencia». La guía también propone cuatro rutas de lectura.`,[u,o,l]);if(b(/\b(catalogo|coleccion|lista de libros|todos los libros|cuantos libros|cuales son los libros)\b/)&&!w.length&&!b(/precio|calendario|tienda|venta|comprar/))return x(`La colección reúne `+n.length+` obras. ¿Buscas un tema o un título en particular?`,[o,u,s]);let j=b(/\b(sinopsis|resu[mn]en|de que (?:se )?(?:va|trata|tratan|habla)|cuentame (?:de|sobre)|argumento|de que se trata)\b/)?`sinopsis`:k?`aviso`:b(/\b(precios?|costo\w*|costar\w*|cuanto (cuesta\w*|valen?|sale\w*|es|por el)|a como|valor|vale|cuestan?|tienda|compra\w*|compro|compre|ventas?|amazon|kindle|adquir\w*|tapa blanda|impreso|papel|disponib\w*|pesos|dolares|cambio|moneda|rd|ebook|preventa)\b/)?`precio`:b(/\b(fechas?|cuando|calendario|agenda|publica\w*|lanzamiento\w*|salida|sale|saldra)\b/)?`fecha`:A||b(/\b(muestras?|sala|leer|lectura previa|adelanto\w*|extracto\w*|capitulo\w*|20 paginas|veinte paginas|prologo|retomar|seguir leyendo|leerlo|prueba)\b/)?`leer`:b(/\b(ficha|sinopsis|resumen|de que (?:va|trata)|paginas|indice|contenido)\b/)?`ficha`:void 0,M=j||g.pendiente||`ficha`;if(!w.length&&b(/\b(?:volumen|libro|tomo) (?:numero )?(?:[09]|\d{2,}|nueve|diez|ix|x)\b/))return x(`Hay ocho volúmenes. ¿Qué título te gustaría consultar?`,[o,u]);if(w.length>1){let t=M===`leer`?w.filter(v):w;return t.length===1?D(t[0],M):x(`Encontré varias obras. ¿Cuál te interesa? Puedes decirme el número de volumen.`,t.map(t=>a(t.numero+`. `+t.titulo,M===`leer`?e(t.numero):M===`precio`?`/tienda/#`+t.slug:h(t))),{pendiente:M})}return O&&(w.length||j||b(/^(ese|este|ese libro|si|el mismo)$/))?D(O,M):j===`leer`?x(`La sala ofrece 20 páginas de cada volumen del II al VIII. Puedes leerlas o escucharlas con una clave gratuita. ¿Qué libro te interesa?`,[s,o,l],{pendiente:`leer`}):j===`precio`?x(`En la tienda verás los precios de Kindle y tapa blanda, el equivalente en pesos dominicanos y la disponibilidad. ¿Qué título o volumen buscas?`,[p,m,a(`Entregas en RD`,`/tienda/#rd`)],{pendiente:`precio`}):j===`sinopsis`?x(`¿De qué libro te gustaría conocer el argumento? Puedes decirme el título o el número de volumen.`,[o,u],{pendiente:`sinopsis`}):j===`fecha`?x(`El calendario reúne las fechas previstas de los ocho libros. Dime un título para consultar su fecha.`,[m,p],{pendiente:`fecha`}):j===`aviso`?x(`¿De qué libro quieres recibir un aviso? Dime el título o el volumen, o elígelo en el formulario.`,[a(`Solicitar aviso`,`/contacto/?motivo=aviso`),m],{pendiente:`aviso`}):b(/\b(libros?|titulos?|obras?)\b/)?x(`Puedes buscar por título o por tema. ¿Qué te interesa leer?`,[o,u]):C(`No he identificado esa consulta. ¿Puedes decirme el título o el tema con otras palabras? También puedes preguntar al autor.`,[d,f,o])}async function k(e,a){await new Promise((t,n)=>{let r=document.createElement(`link`);r.rel=`stylesheet`,r.href=e.dataset.estilos,r.onload=()=>t(),r.onerror=()=>{r.remove(),n(Error(`Estilos del asistente no disponibles`))},document.head.append(r)});let o=new DOMParser().parseFromString(n,`text/html`).body;e.replaceChildren(...o.children),e.setAttribute(`aria-labelledby`,`titulo-guia`),e.setAttribute(`aria-describedby`,`bienvenida-guia`);let s=document.getElementById(`abrir-guia`),c=e.querySelector(`#pregunta-guia`),l=e.querySelector(`#respuestas-guia`),u=e.querySelector(`#hilo-guia`),d=e.querySelector(`#bienvenida-guia`),f=e.querySelector(`#consulta-guia`),p=e.querySelector(`#sugerencias-guia`),m=()=>function(e,t){return{volumen:e.find(e=>t.pathname===h(e)||t.pathname===`/sala/`&&t.searchParams.get(`volumen`)===String(e.numero)||t.pathname===`/tienda/`&&t.hash===`#`+e.slug||t.pathname===`/contacto/`&&t.searchParams.get(`obra`)===e.slug)?.numero}}(a,new URL(location.href)),g=m(),_=[],v=r,y=function(e,n,r){let i=t=>e.querySelector(`#`+t),a=i(`hablar-guia`),o=i(`oir-guia`),s=i(`estado-guia`),c=i(`aviso-voz-guia`),l=i(`permitir-guia`),u=i(`cancelar-guia`),d=window,f=d.SpeechRecognition||d.webkitSpeechRecognition,p=window.speechSynthesis,m=!!(p&&window.SpeechSynthesisUtterance),h,g,_=0,v,y=!1,b=!1,x=!1,S=null,C=e=>{s.textContent=e},w=()=>p?.getVoices().filter(e=>e.localService&&/^es(?:$|[-_])/i.test(e.lang)).sort((e,t)=>Number(/^es[-_]DO/i.test(t.lang))-Number(/^es[-_]DO/i.test(e.lang)))[0],T=(e,t,n)=>{e.setAttribute(`aria-pressed`,String(t)),e.querySelector(`span`).textContent=n};function E(e){y=e,T(o,e,e?`Silenciar`:`Oír respuestas`)}function D(){_++,v&&(v=void 0,p.cancel())}function O(e=!0){clearTimeout(g);let t=h;if(h=void 0,T(a,!1,`Hablar`),e&&t)try{t.abort()}catch{}}function k(){S=null,c.hidden=!0}function A(e){S=e,i(`privacidad-guia`).textContent=e===`dictar`?`Tu navegador podría enviar el audio a su proveedor para transcribirlo. El sitio no guarda grabaciones. Evita dictar datos privados.`:`Tu dispositivo podría enviar la respuesta del asistente a su proveedor de voz para leerla.`,l.textContent=e===`dictar`?`Permitir y hablar`:`Permitir y escuchar`,c.hidden=!1,l.focus()}function j(n){if(D(),!e.open||!y||!m||h)return;let r=w();if(!r&&!x){E(!1),A(`leer`);return}document.dispatchEvent(new Event(`voz:pausar`));let i=t(n.replace(/US\$(\d+)\.(\d\d)/g,`$1 dólares con $2 centavos`).replace(/·/g,`,`)),a=++_;function o(){_===a&&(v=void 0,E(!1),C(`Tu dispositivo no pudo reproducir la voz. Puedes leer la respuesta o instalar una voz en español.`))}function s(){if(a!==_||!e.open)return;let t=i.shift();if(!t){v=void 0;return}let n=new SpeechSynthesisUtterance(t);v=n,n.lang=r?.lang||`es-DO`,r&&(n.voice=r),n.onend=s,n.onerror=o;try{p.speak(n)}catch{o()}}s()}function M(){if(f&&e.open){D(),O(),document.dispatchEvent(new Event(`voz:pausar`));try{let t=new f;h=t,t.lang=`es-DO`,t.continuous=!1,t.interimResults=!1,t.maxAlternatives=1,t.onresult=r=>{if(h!==t||!e.open)return;let i=r.results[0]?.[0]?.transcript?.trim();O(),i?(C(``),n(i.slice(0,300))):C(`No entendí la pregunta. Prueba otra vez o escríbela.`)},t.onerror=e=>{h===t&&(O(!1),C({"not-allowed":`El micrófono está bloqueado. Revisa el permiso del navegador o escribe tu pregunta.`,"service-not-allowed":`El navegador ha bloqueado el dictado. Puedes usar el teclado.`,"audio-capture":`No se encontró un micrófono disponible. Puedes escribir tu pregunta.`,"language-not-supported":`No hay dictado en español en este dispositivo. Prueba el micrófono del teclado.`,network:`No se pudo conectar con el servicio de dictado. Puedes usar el teclado.`}[e.error]||`No te oí. Vuelve a pulsar «Hablar» o escribe tu pregunta.`))},t.onend=()=>{h===t&&(O(!1),C(`Terminó la escucha. Prueba otra vez o escribe tu pregunta.`))},T(a,!0,`Cancelar`),C(`Te escucho…`),t.start(),g=window.setTimeout(()=>{h===t&&(O(),C(`Se ha apagado el micrófono. Pulsa «Hablar» para intentarlo de nuevo.`))},2e4)}catch{O(),C(`El dictado no está disponible ahora. Puedes escribir tu pregunta.`)}}}function N(){D(),O(),k(),C(``)}return a.addEventListener(`click`,()=>{h?(N(),C(`Micrófono apagado.`)):(N(),f?b?M():A(`dictar`):C(`El navegador no ofrece dictado. Puedes usar el micrófono de tu teclado o escribir.`))}),o.addEventListener(`click`,()=>{N(),m?(E(!y),y&&j(r())):C(`La voz no está disponible en este navegador. Las respuestas aparecen en pantalla.`)}),l.addEventListener(`click`,()=>{let e=S;k(),e===`dictar`?(b=!0,a.focus(),m&&E(!0),M()):e===`leer`&&(x=!0,o.focus(),E(!0),j(r()))}),u.addEventListener(`click`,()=>{let e=S===`dictar`?a:o;k(),e.focus()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&e.open&&(N(),E(!1))}),{reiniciar:function(){D(),O(),k(),C(``),E(!1),b=x=!1},preparar:N,decir:j}}(e,C,()=>v),b=e=>{let t=document.createElement(`p`);return t.textContent=e,t};function x(){y.reiniciar(),l.replaceChildren(),c.value=``,g=m(),_=[],v=r,d.textContent=r,u.scrollTop=0}function S(){e.open&&e.close(),x()}function C(t){let n=t.trim().slice(0,300);if(!e.open||!n)return;y.preparar(),c.value=``;let r=function(e,t){let n=i(e).match(/^(?:(?:abre|abrir|ir a|elige|elegir|visitar|llevame a) )?(?:la )?(?:opcion (\w+)|(\w+) opcion)$/);if(!n)return;let r=T(n[1]||n[2]);return r?t[r-1]:void 0}(n,_);if(r){S(),location.assign(r.url);return}let o=/\b(?:[a-z2-9]{4}[ -]?){8}\b|\b(?:\d[ -]?){13,19}\b/i.test(n),s=o?{texto:`Por tu privacidad, no incluyas claves ni datos bancarios. Puedes entrar con tu clave en la sala de lectura.`,vias:[{etiqueta:`Abrir la sala de lectura`,url:`/sala/`}],contexto:{}}:O(n,a,g);g=s.contexto,_=s.vias,v=[s.texto,..._.map((e,t)=>`Opción `+(t+1)+`. `+e.etiqueta+`.`)].join(` `),(`SpeechRecognition`in window||`webkitSpeechRecognition`in window)&&(v+=` Para seguir un enlace, pulsa Hablar y di, por ejemplo, abrir opción uno.`);let d=document.createElement(`div`);d.className=`turno`;let f=b(o?`Consulta privada`:n);f.className=`pregunta`;let p=b(s.texto);p.className=`respuesta`;let m=document.createElement(`div`);m.className=`rutas`;for(let e of _){let t=document.createElement(`a`);t.href=e.url,t.textContent=e.etiqueta,m.append(t)}d.append(f,p,m),l.append(d),l.childElementCount>10&&l.firstElementChild?.remove();let h=d.getBoundingClientRect().top-u.getBoundingClientRect().top;u.scrollTop+=h-12,y.decir(v)}e.querySelector(`#cerrar-guia`).addEventListener(`click`,S),e.querySelector(`#reiniciar-guia`).addEventListener(`click`,()=>{x(),e.querySelector(`#cerrar-guia`).focus()}),e.addEventListener(`cancel`,e=>{e.preventDefault(),S()}),e.addEventListener(`click`,t=>{t.target===e&&S(),t.target instanceof Element&&t.target.closest(`a`)&&(y.reiniciar(),setTimeout(S,0))}),e.addEventListener(`close`,()=>{e.open||(x(),s.focus({preventScroll:!0}))}),p.addEventListener(`click`,e=>{e.target instanceof HTMLButtonElement&&C(e.target.innerText)}),f.addEventListener(`submit`,e=>{e.preventDefault(),c.value.trim()?C(c.value):c.focus()}),window.addEventListener(`pagehide`,S);let w=()=>{if(!e.open||!window.visualViewport)return;let t=window.visualViewport;t.scale===1&&(e.style.setProperty(`--alto-visible`,t.height+`px`),e.style.setProperty(`--teclado`,Math.max(0,innerHeight-t.height-t.offsetTop)+`px`))};return window.visualViewport?.addEventListener(`resize`,w),window.visualViewport?.addEventListener(`scroll`,w),()=>{x(),e.showModal(),w(),matchMedia(`(pointer: fine) and (min-width: 760px)`).matches&&c.focus({preventScroll:!0})}}export{k as iniciar};