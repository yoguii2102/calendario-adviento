/* ============================================================
   NUESTRO DICIEMBRE JUNTOS ❤️ — script.js
   Lógica del calendario de Adviento romántico
   ============================================================

   CÓMO PERSONALIZAR:
   1) FOTOGRAFÍAS: más abajo verás el objeto "contenidoDias".
      Cada día tiene una propiedad "foto" con la ruta a la imagen.
      Coloca tus fotos en la carpeta "imagenes" con estos nombres:
        imagenes/dia1.jpg
        imagenes/dia2.jpg
        ...
        imagenes/dia24.jpg
       (Puedes usar .jpg, .png o .jpeg, solo ajusta la ruta aquí abajo)
       Para poner varias fotos en un mismo día, cambia "foto" por "fotos":
         fotos: ["imagenes/dia1.jpg", "imagenes/dia1-b.jpg", "imagenes/dia1-c.jpg"]
       Aparecerán flechas y puntos para cambiar de imagen.

    2) VIDEOS: pega cada enlace de YouTube en "videosDias" (uno por día).
       Se mostrará como un recuerdo más, al final de la galería del día.


   3) MENSAJES: cambia el texto de la propiedad "mensaje" de cada día.

    El calendario comprueba la fecha del dispositivo al cargar y al
    pulsar cada casilla, así que los días futuros siguen bloqueados.
    Es una protección visual: el contenido vive en el navegador.
   ============================================================ */

(function () {
  "use strict";

  /* ----------------------------------------------------------
     1) CONTENIDO DE CADA DÍA: foto + mensaje romántico
     Personaliza aquí libremente cada mensaje y cada ruta de foto.
     ---------------------------------------------------------- */
  const contenidoDias = {
    1: {
      fotos: ["imagenes/dia16.jpg", "imagenes/dia6.jpg", "imagenes/dia44.jpg"],
      mensaje: "Hoy empieza nuestro primer diciembre. Cada carta que abramos juntos es una excusa más para recordarte cuánto significas para mí. Y estas tres fotos hoy me han hecho sonreír otra vez: ahí estás tú, y ahí está mi parte favorita de todo."
    },
    2: {
      fotos: ["imagenes/dia10.jpg", "imagenes/dia12b.jpg", "imagenes/dia45.jpg"],
      mensaje: "Hay días normales que, contigo al lado, dejan de serlo. Gracias por convertir lo cotidiano en algo que espero con ganas."
    },
    3: {
      fotos: ["imagenes/dia19b.jpg", "imagenes/dia14.jpg", "imagenes/dia46.jpg"],
      mensaje: "Me encanta cómo te ríes cuando crees que nadie te está mirando. Yo sí te miro, y cada vez me enamoro un poco más."
    },
    4: {
      fotos: ["imagenes/dia3.jpg", "imagenes/dia15.jpg", "imagenes/dia47.jpg"],
      mensaje: "Si pudiera elegir una y otra vez con quién compartir mis días, siempre te elegiría a ti, sin dudarlo."
    },
    5: {
      fotos: ["imagenes/dia13.jpg", "imagenes/dia24b.jpg", "imagenes/dia48.jpg"],
      mensaje: "A veces te miro y pienso en lo afortunado que soy de tenerte cerca. Hoy es uno de esos días."
    },
    6: {
      fotos: ["imagenes/dia23.jpg", "imagenes/dia25.jpg", "imagenes/dia49.jpg"],
      mensaje: "Contigo he aprendido que el amor también se construye en los detalles pequeños: un mensaje, un abrazo, una mirada o un beso."
    },
    7: {
      fotos: ["imagenes/dia7.jpg", "imagenes/dia26.jpg", "imagenes/dia50.jpg"],
      mensaje: "Me encanta cuando nos reímos hasta que nos duela todo. Guardo esos momentos como pequeños tesoros; todos los días recuerdo esos días."
    },
    8: {
      fotos: ["imagenes/dia17.jpg", "imagenes/dia27.jpg", "imagenes/dia51.jpg"],
      mensaje: "No necesito que sea un día especial para quererte. Te amo todos los días, cada minuto, cada segundo, cada milisegundo de mi vida."
    },
    9: {
      fotos: ["imagenes/dia1.jpg", "imagenes/dia28.jpg", "imagenes/dia52.jpg"],
      mensaje: "Me gusta pensar en nuestros planes futuros, en todo lo que aún nos queda por vivir juntos y todo lo que podemos llegar a construir."
    },
    10: {
      fotos: ["imagenes/dia11.jpg", "imagenes/dia29.jpg", "imagenes/dia53.png"],
      mensaje: "Hoy quiero recordarte que eres mi lugar favorito, al que siempre voy a ir sin importar lo que pase."
    },
    11: {
      fotos: ["imagenes/dia20.jpg", "imagenes/dia30.jpg", "imagenes/dia54.jpg"],
      mensaje: "Hay algo en tu forma de cuidarme que me hace sentir bien que estemos donde estemos o con quien sea."
    },
    12: {
      fotos: ["imagenes/dia4.jpg", "imagenes/dia31.jpg", "imagenes/dia55.jpg"],
      mensaje: "Ya hemos llegado a la mitad del calendario. Tres fotos, tres recuerdos y la misma certeza de siempre: contigo todo es mejor, todo es más bonito."
    },
    13: {
      fotos: ["imagenes/dia23b.jpg", "imagenes/dia32.jpg", "imagenes/dia56.jpg"],
      mensaje: "Gracias por escucharme incluso cuando no digo las cosas bien a la primera. Eso también es amor, y te pido perdón por todo lo malo. Yo contigo lo quiero todo y voy a seguir mejorando."
    },
    14: {
      fotos: ["imagenes/dia8.jpg", "imagenes/dia33.jpg", "imagenes/dia57.jpg"],
      mensaje: "Si tuviera que describir la felicidad con una imagen, sin duda sería una tarde cualquiera contigo, aunque no hagamos mucho; simplemente, al estar contigo, todo mi desorden se arregla por un instante."
    },
    15: {
      fotos: ["imagenes/dia18.jpg", "imagenes/dia34.jpg", "imagenes/dia58.jpg"],
      mensaje: "Me encanta lo bien que encajamos, incluso en nuestras diferencias, porque siento que cada día nos amamos más."
    },
    16: {
      fotos: ["imagenes/dia1b.jpg", "imagenes/dia35.jpg", "imagenes/dia59.jpg"],
      mensaje: "Hoy solo quiero decirte: gracias por quedarte, por elegirme también en los días difíciles."
    },
    17: {
      fotos: ["imagenes/dia12.jpg", "imagenes/dia36.jpg", "imagenes/dia60.jpg"],
      mensaje: "Cada vez que me abrazas siento que el mundo se detiene un segundo solo para nosotros dos; cada vez que te abrazo me siento tan bien que estaría abrazado a ti toda la vida."
    },
    18: {
      fotos: ["imagenes/dia21.jpg", "imagenes/dia37.png", "imagenes/dia61.jpg"],
      mensaje: "Quiero seguir sumando recuerdos contigo: bobadas, silencios cómodos, risas tontas y todo lo que puedas imaginar, pero que siempre sea a tu lado."
    },
    19: {
      fotos: ["imagenes/dia5.jpg", "imagenes/dia38.jpg", "imagenes/dia62.jpg"],
      mensaje: "Ya casi es Navidad. Me detengo un momento a mirar estas tres fotos y pienso que tú eres, sin duda, mi parte favorita del día."
    },
    20: {
      fotos: ["imagenes/dia24.jpg", "imagenes/dia39.jpg"],
      mensaje: "Me ilusiona pensar en estos días contigo: luces, cobijas, velas, películas y tu mano siempre buscando la mía para dormir juntos."
    },
    21: {
      fotos: ["imagenes/dia9.jpg", "imagenes/dia40.jpg"],
      mensaje: "Eres de esas personas que hacen que todo pese menos, simplemente por estar ahí."
    },
    22: {
      fotos: ["imagenes/dia19.jpg", "imagenes/dia41.jpg"],
      mensaje: "Ya casi llegamos a Nochebuena, y no se me ocurre mejor compañía para estas fechas que la tuya. Ya quiero que sea ese día para pasarlo bien a tu lado."
    },
    23: {
      fotos: ["imagenes/dia2.jpg", "imagenes/dia42.jpg"],
      mensaje: "Mañana es el gran día. Hoy me detengo en estas dos imágenes y solo quiero decirte que estoy deseando seguir escribiendo contigo muchos diciembres más."
    },
    24: {
      fotos: ["imagenes/dia22.jpg", "imagenes/dia43.jpg"],
      mensaje: "Hoy es Nochebuena, y quiero que sepas algo: de todos los regalos que la vida me ha dado, tú eres el que más cuido. Gracias por tu paciencia, por tu cariño, por elegirme cada día y por hacer de este diciembre —y de todos los que vendrán— algo realmente especial. Estas dos fotos son solo un pequeño resumen de todo lo que guardo para ti. Te amo, hoy y siempre."
    }
  };

  // Canciones tomadas de canciones.docx.
  // El día 1 es "Diciembre"; el resto se asignó en un orden aleatorio fijo.
  const videosDias = {
    1: "https://youtu.be/Ne7KwLfIkrY?is=D3L3geIEQVC_07V6", // Diciembre
    2: "https://youtu.be/qUA6dhh2DqY?is=Fv1lnJulYJOLBUUt", // Niña bonita
    3: "https://youtu.be/z3bF6Op-2Ok?si=go0tuhuEqtMeKd1S", // Tu poeta
    4: "https://youtu.be/PVFmxb4M-PQ?is=78bjs-4ado54AwnE", // Quiero quedarme en ti
    5: "https://youtu.be/RhWzmv1qnzE?is=Ews1mOnGaErO6G7o", // Viví en el limbo
    6: "https://youtu.be/486vIyoz138?is=4-ZSTmGYjQ9CwVpO", // Siempre seré
    7: "https://youtu.be/Ohg0Rgzcc_g?is=ez6U5WpI9cDaayAN", // Un amor como tú
    8: "https://youtu.be/3CsevoKZ4fw?is=6YygTqM72QXhRg8_", // La mujer que yo amo
    9: "https://youtu.be/S0Ps_5ABIbE?is=G4IBDbHaEPI41pIZ", // Tengo ganas
    10: "https://youtu.be/YHG0LoFS7ws?is=WaWelzxs9AJa1jj0", // I Won
    11: "https://youtu.be/486vIyoz138?is=JFANN097ihccxR_v", // Lo pasado pasado
    12: "https://youtu.be/cZgs4E-4V_g?is=zNJp9URrCy3JT0CV", // Tragado de ti
    13: "https://youtu.be/fGulooMbVh8?is=sje-gI77ZZ0TEr2l", // Me sobran las palabras
    14: "https://youtu.be/41VzNGYobKs?is=PnEjx2jcgWaVMTn8", // Te amaré
    15: "https://youtu.be/PuZCB4gIKF8?is=tyFNEC5WUi7aDFAL", // Loco enamorado
    16: "https://youtu.be/l7hzxR3blMs?is=AyhJgy30ITEj39bc", // Sola
    17: "https://youtu.be/8aDmnOgBXZA?is=TTfzyiCD1EDBzFQ6", // Con tus besos
    18: "https://youtu.be/XFOY8z1BR3o?is=bip4YXyygq3XTyP4", // Mil de aura
    19: "https://youtu.be/dR-T5nnkjvQ?is=o4qrmiB2bhZc2cWy", // Donde nadie puede ir
    20: "https://youtu.be/AcbBKIShKh8?is=mr3h3MY3WU1BjmVQ", // Quiero ser tuyo
    21: "https://youtu.be/pz9O3UeM_o0?is=081l2PdkI9CcoI0o", // Virgen
    22: "https://youtu.be/9gnBdcDpBEU?is=6inZpj0u82PTh_TH", // La más bella
    23: "https://youtu.be/QsRhHEIn0Nw?is=SvMusQk9mMT_7jI", // Una y otra vez
    24: "https://youtu.be/RMh63BiyuzM?is=tZkLTKT-BAX3zgK9"  // Me la juego toda
  };

  // Textos que acompañan a algunas canciones (se muestran al llegar al vídeo).
  const notasCanciones = {
    "https://youtu.be/XFOY8z1BR3o?is=bip4YXyygq3XTyP4": "Esta canción fue la primera que te dediqué, cuando llevábamos pocos días hablando. Cuando la escucho, te recuerdo a ti y la primera vez que te vi, que te besé y que te abracé, sin saber que llegaría a amarte tanto.",
    "https://youtu.be/486vIyoz138?is=JFANN097ihccxR_v": "Te dedico esta canción, aunque no habla mucho de nosotros. Significa mucho para mí, pues es la canción que mi papá estaba cantando cuando te mostré el vídeo de él. Me hubiera gustado poder cantártela con él."
  };

  /* ----------------------------------------------------------
     2) CONFIGURACIÓN DE FECHAS
     El calendario es para diciembre. Se usa el año actual del
     dispositivo para que funcione automáticamente cada año.
     ---------------------------------------------------------- */
  const TOTAL_DIAS = 24;
  const DIA_NAVIDAD = 25;
  const MES_DICIEMBRE = 11; // en JavaScript, los meses van de 0 a 11
  const MODO_PREVISUALIZACION = false; // false = los días se desbloquean según la fecha real
  const DIAS_BLOQUEADOS_PRUEBA = []; // días extra bloqueados para pruebas

  function obtenerAhora() {
    return new Date();
  }

  function diaDeHoySiEsDiciembre(ahora) {
    if (MODO_PREVISUALIZACION) {
      return TOTAL_DIAS;
    }
    // Fuera de diciembre devuelve 0 para que el calendario se reinicie
    // automáticamente el año que viene.
    if (ahora.getMonth() !== MES_DICIEMBRE) {
      return 0;
    }
    return ahora.getDate();
  }

  function diaEstaDesbloqueado(dia) {
    if (DIAS_BLOQUEADOS_PRUEBA.includes(dia)) {
      return false;
    }
    const hoy = diaDeHoySiEsDiciembre(obtenerAhora());
    return dia <= hoy;
  }

  /* ----------------------------------------------------------
     3) LOCALSTORAGE: recordar qué días se han abierto ya
     ---------------------------------------------------------- */
  const CLAVE_STORAGE = "adviento-dias-abiertos-" + new Date().getFullYear();
  let diasAbiertosGuardados = [];

  function obtenerDiasAbiertos() {
    try {
      const datos = localStorage.getItem(CLAVE_STORAGE);
      const parseados = datos ? JSON.parse(datos) : [];
      return Array.isArray(parseados) ? parseados : [];
    } catch (e) {
      return [];
    }
  }

  function marcarDiaComoAbierto(dia) {
    if (!diasAbiertosGuardados.includes(dia)) {
      diasAbiertosGuardados.push(dia);
    }
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(diasAbiertosGuardados));
    } catch (e) {
      /* almacenamiento no disponible: no pasa nada, solo no se recordará */
    }
  }

  /* ----------------------------------------------------------
     4) CONSTRUIR EL CALENDARIO (24 casillas)
     ---------------------------------------------------------- */
  const contenedorCalendario = document.getElementById("calendario");
  const progresoTexto = document.getElementById("progreso-texto");
  const progresoBarra = document.getElementById("progreso-barra-relleno");

  function actualizarProgreso() {
    // La barra avanza sola según los días de diciembre que ya han pasado,
    // no según las puertas que se hayan abierto.
    const diaHoy = Math.min(diaDeHoySiEsDiciembre(obtenerAhora()), TOTAL_DIAS);
    progresoTexto.textContent = diaHoy + " de " + TOTAL_DIAS + " días desbloqueados";
    progresoBarra.style.width = (diaHoy / TOTAL_DIAS) * 100 + "%";
  }

  function crearCasillas() {
    const diaHoy = diaDeHoySiEsDiciembre(obtenerAhora());
    const diaActual = Math.min(diaHoy, TOTAL_DIAS);

    for (let dia = 1; dia <= TOTAL_DIAS; dia++) {
      const casilla = document.createElement("button");
      casilla.type = "button";
      casilla.className = "casilla";
      casilla.dataset.dia = String(dia);

      const desbloqueado = diaEstaDesbloqueado(dia);
      const yaAbierto = diasAbiertosGuardados.includes(dia);
      const esHoy = dia === diaActual;

      if (!desbloqueado) {
        casilla.classList.add("bloqueada");
        casilla.setAttribute("aria-disabled", "true");
        const candado = document.createElement("span");
        candado.className = "candado-casilla";
        candado.innerHTML = candadoSVG();
        casilla.appendChild(candado);
      }
      if (yaAbierto && desbloqueado) {
        casilla.classList.add("abierta");
      }
      if (esHoy) {
        casilla.classList.add("hoy");
      }

      casilla.setAttribute(
        "aria-label",
        "Día " + dia + (desbloqueado ? ", abrir sorpresa" : ", todavía bloqueado")
      );

      const numero = document.createElement("span");
      numero.className = "casilla-numero";
      numero.textContent = String(dia);
      casilla.appendChild(numero);

      if (desbloqueado) {
        const icono = document.createElement("span");
        icono.className = "casilla-icono";
        icono.innerHTML = elegirIconoDecorativo(dia);
        casilla.appendChild(icono);
      }

      if (esHoy) {
        const etiqueta = document.createElement("span");
        etiqueta.className = "etiqueta-hoy";
        etiqueta.textContent = "hoy";
        casilla.appendChild(etiqueta);
      }

      casilla.addEventListener("click", function (evento) {
        manejarClickCasilla(dia, casilla, evento);
        if (diaEstaDesbloqueado(dia)) {
          casilla.setAttribute("aria-label", "Día " + dia + ", ya abierta");
        }
      });

      contenedorCalendario.appendChild(casilla);
    }
  }

  function elegirIconoDecorativo(dia) {
    const iconos = [estrellaSVG, copoSVG, sparkleSVG, hojaSVG, corazonSVG];
    return iconos[dia % iconos.length]();
  }

  function envolverSVG(contenido) {
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' +
      contenido +
      "</svg>"
    );
  }

  function estrellaSVG() {
    return envolverSVG(
      '<path d="M12 3 L14.2 9.2 L21 9.4 L15.6 13.4 L17.6 20 L12 16.2 L6.4 20 L8.4 13.4 L3 9.4 L9.8 9.2 Z"/>'
    );
  }

  function copoSVG() {
    return envolverSVG(
      '<path d="M12 2 V22 M4 7 L20 17 M20 7 L4 17"/>'
    );
  }

  function sparkleSVG() {
    return envolverSVG(
      '<path d="M12 2 C12 7 13 9 18 9 C13 9 12 11 12 16 C12 11 11 9 6 9 C11 9 12 7 12 2 Z" fill="currentColor" stroke="none"/>'
    );
  }

  function hojaSVG() {
    return envolverSVG(
      '<path d="M12 20 V6"/><ellipse cx="9" cy="10" rx="3" ry="1.6" transform="rotate(-30 9 10)"/><ellipse cx="15" cy="14" rx="3" ry="1.6" transform="rotate(30 15 14)"/>'
    );
  }

  function corazonSVG() {
    return envolverSVG(
      '<path d="M12 20 C7 15 3 11.5 3 7.8 C3 5 5.2 3 7.8 3 C9.6 3 11 4 12 5.5 C13 4 14.4 3 16.2 3 C18.8 3 21 5 21 7.8 C21 11.5 17 15 12 20 Z"/>'
    );
  }

  function candadoSVG() {
    return envolverSVG(
      '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10 V7 a4 4 0 0 1 8 0 v3"/>'
    );
  }

  /* ----------------------------------------------------------
     5) MANEJAR CLICK EN UNA CASILLA
     IMPORTANTE: la comprobación de si el día está desbloqueado
     se hace AQUÍ, en el momento del click, usando la fecha real
     del dispositivo (diaEstaDesbloqueado). No basta con fiarse
     de las clases CSS que se pintaron al cargar la página, así
     que aunque alguien manipule el HTML desde las herramientas
     del navegador, el contenido no se mostrará si la fecha real
     no ha llegado todavía.
     ---------------------------------------------------------- */
  function manejarClickCasilla(dia, casilla, evento) {
    casilla.classList.add("pulsando");
    setTimeout(() => casilla.classList.remove("pulsando"), 350);

    if (!diaEstaDesbloqueado(dia)) {
      mostrarModalBloqueado();
      return;
    }

    abrirModalDia(dia);
    const rect = casilla.getBoundingClientRect();
    crearParticulasCorazon(
      evento.clientX || rect.left + rect.width / 2,
      evento.clientY || rect.top + rect.height / 2
    );

    if (!casilla.classList.contains("abierta")) {
      casilla.classList.add("abierta");
      if (!MODO_PREVISUALIZACION) {
        marcarDiaComoAbierto(dia);
        actualizarProgreso();
      }
    }
  }

  /* ----------------------------------------------------------
     6) MODAL DE SORPRESA DEL DÍA
     ---------------------------------------------------------- */
  const overlayModal = document.getElementById("modal-overlay");
  const modalTitulo = document.getElementById("modal-titulo");
  const modalFoto = document.getElementById("modal-foto");
  const modalVideo = document.getElementById("modal-video");
  const modalMensaje = document.getElementById("modal-mensaje");
  const modalNotaCancion = document.getElementById("modal-nota-cancion");
  const botonCerrar = document.getElementById("modal-cerrar");
  const botonVolver = document.getElementById("btn-volver");
  const carruselAnterior = document.getElementById("carrusel-anterior");
  const carruselSiguiente = document.getElementById("carrusel-siguiente");
  const carruselContador = document.getElementById("carrusel-contador");
  const carruselPuntos = document.getElementById("carrusel-puntos");
  const botonCancion = document.getElementById("btn-cancion");
  let ultimoElementoActivo = null;
  let diaAbiertoActual = 0;
  let mediasDelDia = [];
  let indiceMedia = 0;

  function abrirOverlay(overlay, elementoConFoco) {
    ultimoElementoActivo = document.activeElement;
    overlay.classList.add("visible");
    document.body.classList.add("modal-abierto");
    elementoConFoco.focus();
  }

  function cerrarOverlay(overlay) {
    if (!overlay.classList.contains("visible")) return;
    overlay.classList.remove("visible");
    if (!document.querySelector(".modal-overlay.visible")) {
      document.body.classList.remove("modal-abierto");
    }
    if (ultimoElementoActivo && typeof ultimoElementoActivo.focus === "function") {
      ultimoElementoActivo.focus();
    }
  }

  function obtenerIdYouTube(enlace) {
    const coincidencia = String(enlace || "").match(
      /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    return coincidencia ? coincidencia[1] : null;
  }

  function obtenerMediasDelDia(dia, datos) {
    const fotos = Array.isArray(datos.fotos) && datos.fotos.length
      ? datos.fotos
      : datos.foto ? [datos.foto] : [];
    const medias = fotos.map(function (ruta) {
      return { tipo: "foto", src: ruta };
    });
    const idVideo = obtenerIdYouTube(videosDias[dia]);
    if (idVideo) {
      medias.push({
        tipo: "video",
        src: idVideo,
        nota: notasCanciones[videosDias[dia]] || ""
      });
    }
    return medias;
  }

  function mostrarMediaActual() {
    const media = mediasDelDia[indiceMedia];
    const total = mediasDelDia.length;

    if (media.tipo === "video") {
      modalFoto.hidden = true;
      modalVideo.hidden = false;
      modalVideo.title = "Video del día " + diaAbiertoActual;
      modalVideo.src = "https://www.youtube.com/embed/" + media.src;
    } else {
      modalVideo.hidden = true;
      modalVideo.removeAttribute("src");
      modalFoto.hidden = false;
      modalFoto.alt =
        "Recuerdo " + (indiceMedia + 1) + " de " + total + " del día " + diaAbiertoActual;
      modalFoto.onerror = function () {
        // Si todavía no se ha colocado la foto, mostramos un aviso amable.
        modalFoto.onerror = null;
        const texto = "Coloca aquí tu foto: " + media.src;
        modalFoto.src =
          "data:image/svg+xml;utf8," +
          encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320">' +
            '<rect width="100%" height="100%" fill="#f6d9d9"/>' +
            '<text x="50%" y="50%" font-size="18" fill="#6b1021" text-anchor="middle" font-family="sans-serif">' +
            texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") +
            "</text></svg>"
          );
      };
      modalFoto.src = media.src;
    }

    // El texto especial de la canción solo se muestra al llegar al vídeo.
    if (media.tipo === "video" && media.nota) {
      modalNotaCancion.textContent = media.nota;
      modalNotaCancion.hidden = false;
    } else {
      modalNotaCancion.hidden = true;
      modalNotaCancion.textContent = "";
    }

    const conVarias = total > 1;
    carruselAnterior.hidden = !conVarias;
    carruselSiguiente.hidden = !conVarias;
    carruselContador.hidden = !conVarias;
    carruselPuntos.hidden = !conVarias;
    carruselContador.textContent = indiceMedia + 1 + " / " + total;

    const indiceVideo = mediasDelDia.findIndex(function (recuerdo) {
      return recuerdo.tipo === "video";
    });
    botonCancion.hidden = indiceVideo === -1;

    carruselPuntos.innerHTML = "";
    if (conVarias) {
      mediasDelDia.forEach(function (recuerdo, indice) {
        const punto = document.createElement("button");
        punto.type = "button";
        punto.className = "carrusel-punto" + (indice === indiceMedia ? " activo" : "");
        punto.setAttribute(
          "aria-label",
          "Ver " + (recuerdo.tipo === "video" ? "video" : "foto") + " " + (indice + 1) + " de " + total
        );
        if (indice === indiceMedia) {
          punto.setAttribute("aria-current", "true");
        }
        punto.addEventListener("click", function () {
          indiceMedia = indice;
          mostrarMediaActual();
        });
        carruselPuntos.appendChild(punto);
      });
    }
  }

  function cambiarMedia(paso) {
    if (mediasDelDia.length < 2) return;
    indiceMedia = (indiceMedia + paso + mediasDelDia.length) % mediasDelDia.length;
    mostrarMediaActual();
  }

  function abrirModalDia(dia) {
    // Doble comprobación de seguridad por si esta función se
    // llamara desde otro punto del código sin pasar por el click.
    if (!diaEstaDesbloqueado(dia)) {
      mostrarModalBloqueado();
      return;
    }

    const datos = contenidoDias[dia] || {
      foto: "imagenes/dia" + dia + ".jpg",
      mensaje: "Un pequeño recuerdo especial para este día. (Añade tu mensaje en script.js)"
    };

    diaAbiertoActual = dia;
    modalTitulo.textContent = "Día " + dia;
    modalMensaje.textContent = datos.mensaje;
    mediasDelDia = obtenerMediasDelDia(dia, datos);
    indiceMedia = 0;

    // Si la canción del día tiene un texto especial, abrimos directamente
    // en el vídeo para que la canción y su texto aparezcan ese día.
    const indiceVideoConNota = mediasDelDia.findIndex(function (recuerdo) {
      return recuerdo.tipo === "video" && recuerdo.nota;
    });
    if (indiceVideoConNota !== -1) {
      indiceMedia = indiceVideoConNota;
    }

    mostrarMediaActual();

    abrirOverlay(overlayModal, botonCerrar);
  }

  function cerrarModalDia() {
    cerrarOverlay(overlayModal);
    modalVideo.removeAttribute("src");
  }

  botonCerrar.addEventListener("click", cerrarModalDia);
  botonVolver.addEventListener("click", cerrarModalDia);
  carruselAnterior.addEventListener("click", function () { cambiarMedia(-1); });
  carruselSiguiente.addEventListener("click", function () { cambiarMedia(1); });
  botonCancion.addEventListener("click", function () {
    const indiceVideo = mediasDelDia.findIndex(function (recuerdo) {
      return recuerdo.tipo === "video";
    });
    if (indiceVideo === -1) return;
    indiceMedia = indiceVideo;
    mostrarMediaActual();
  });
  overlayModal.addEventListener("click", function (e) {
    if (e.target === overlayModal) cerrarModalDia();
  });

  /* ----------------------------------------------------------
     7) MODAL DE DÍA BLOQUEADO
     ---------------------------------------------------------- */
  const overlayBloqueado = document.getElementById("modal-bloqueado-overlay");
  const botonVolverBloqueado = document.getElementById("btn-volver-bloqueado");

  function mostrarModalBloqueado() {
    abrirOverlay(overlayBloqueado, botonVolverBloqueado);
  }
  function cerrarModalBloqueado() {
    cerrarOverlay(overlayBloqueado);
  }
  botonVolverBloqueado.addEventListener("click", cerrarModalBloqueado);
  overlayBloqueado.addEventListener("click", function (e) {
    if (e.target === overlayBloqueado) cerrarModalBloqueado();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      cerrarModalDia();
      cerrarModalBloqueado();
      return;
    }
    if (overlayModal.classList.contains("visible")) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        cambiarMedia(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        cambiarMedia(1);
        return;
      }
    }
    if (e.key !== "Tab") return;

    const overlay = document.querySelector(".modal-overlay.visible");
    if (!overlay) return;
    const focos = Array.from(
      overlay.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (elemento) { return elemento.offsetParent !== null; });
    if (!focos.length) return;

    const primero = focos[0];
    const ultimo = focos[focos.length - 1];
    if (e.shiftKey && document.activeElement === primero) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primero.focus();
    }
  });

  /* ----------------------------------------------------------
     8) CUENTA ATRÁS HASTA NAVIDAD
     ---------------------------------------------------------- */
  const elDias = document.getElementById("ca-dias");
  const elHoras = document.getElementById("ca-horas");
  const elMin = document.getElementById("ca-min");
  const elSeg = document.getElementById("ca-seg");
  const elTextoCuentaAtras = document.getElementById("cuenta-atras-texto");

  function actualizarCuentaAtras() {
    if (document.hidden) return;
    const ahora = obtenerAhora();
    const navidad = new Date(ahora.getFullYear(), MES_DICIEMBRE, DIA_NAVIDAD, 0, 0, 0);

    if (ahora > navidad) {
      // Si ya pasó la Navidad de este año, mostramos 0 y cambiamos el texto
      elDias.textContent = "00";
      elHoras.textContent = "00";
      elMin.textContent = "00";
      elSeg.textContent = "00";
      elTextoCuentaAtras.textContent = "¡Feliz Navidad, mi amor! 🎄❤️";
      return;
    }

    const diferenciaMs = navidad - ahora;
    const dias = Math.floor(diferenciaMs / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenciaMs / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferenciaMs / (1000 * 60)) % 60);
    const segundos = Math.floor((diferenciaMs / 1000) % 60);

    elDias.textContent = String(dias).padStart(2, "0");
    elHoras.textContent = String(horas).padStart(2, "0");
    elMin.textContent = String(minutos).padStart(2, "0");
    elSeg.textContent = String(segundos).padStart(2, "0");
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) actualizarCuentaAtras();
  });

  /* ----------------------------------------------------------
     9) COPOS DE NIEVE DECORATIVOS
     ---------------------------------------------------------- */
  let cantidadCoposActual = 0;
  let temporizadorCopos = null;

  function crearCoposDeNieve() {
    const contenedor = document.getElementById("copos");
    const simbolos = ["❄", "❅", "❆"];
    const cantidad = window.innerWidth < 600 ? 16 : 28;
    cantidadCoposActual = cantidad;
    contenedor.innerHTML = "";

    for (let i = 0; i < cantidad; i++) {
      const copo = document.createElement("span");
      copo.className = "copo";
      copo.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
      copo.style.left = Math.random() * 100 + "vw";
      copo.style.fontSize = 10 + Math.random() * 16 + "px";
      const duracion = 8 + Math.random() * 12;
      copo.style.animationDuration = duracion + "s";
      copo.style.animationDelay = Math.random() * duracion + "s";
      contenedor.appendChild(copo);
    }
  }

  window.addEventListener("resize", function () {
    const cantidadDeseada = window.innerWidth < 600 ? 16 : 28;
    if (cantidadDeseada === cantidadCoposActual) return;
    clearTimeout(temporizadorCopos);
    temporizadorCopos = setTimeout(crearCoposDeNieve, 300);
  });

  /* ----------------------------------------------------------
     10) PARTÍCULAS DE CORAZONES AL ABRIR UN DÍA
     ---------------------------------------------------------- */
  function crearParticulasCorazon(x, y) {
    const simbolos = ["💖", "💕", "✨", "💗"];
    const cantidad = 8;

    for (let i = 0; i < cantidad; i++) {
      const particula = document.createElement("span");
      particula.className = "particula-corazon";
      particula.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
      particula.style.left = x + (Math.random() * 60 - 30) + "px";
      particula.style.top = y + "px";
      particula.style.animationDelay = Math.random() * 0.2 + "s";
      document.body.appendChild(particula);

      setTimeout(() => particula.remove(), 1800);
    }
  }

  /* ----------------------------------------------------------
     11) INICIALIZACIÓN
     ---------------------------------------------------------- */
  function iniciar() {
    diasAbiertosGuardados = obtenerDiasAbiertos();
    crearCasillas();
    actualizarProgreso();
    crearCoposDeNieve();
    actualizarCuentaAtras();
    setInterval(actualizarCuentaAtras, 1000);

    // Si la página se queda abierta y cambia el día (medianoche),
    // se desbloquea la nueva casilla y avanza la barra sin recargar.
    let diaCalculado = Math.min(diaDeHoySiEsDiciembre(obtenerAhora()), TOTAL_DIAS);
    setInterval(function () {
      const diaHoy = Math.min(diaDeHoySiEsDiciembre(obtenerAhora()), TOTAL_DIAS);
      if (diaHoy === diaCalculado) return;
      diaCalculado = diaHoy;
      contenedorCalendario.innerHTML = "";
      crearCasillas();
      actualizarProgreso();
    }, 30000);
  }

  document.addEventListener("DOMContentLoaded", iniciar);
})();
