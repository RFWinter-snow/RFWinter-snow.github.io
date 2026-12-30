(() => {

    const sonidosClickApp = [
        "imagenes/sonidos/click.mp3",
    ];
    const sonidosLibro = [
        "imagenes/sonidos/libro1.mp3",
        "imagenes/sonidos/libro2.mp3",
        "imagenes/sonidos/libro3.mp3"
    ];

    const sonidosRayo = [
        "imagenes/sonidos/rayo3.mp3",
    ];

    const aplicaciones = [
        {
            nombre: "Adobe Photoshop",
            icono: "imagenes/imagenes/photoshop.png",
            descripcion: "Fotomontaje, texturas y edición de imagen.",
            trabajos: [
                { titulo: "Composición Photoshop 01", src: "imagenes/imagenes/photoshop1.png" },
                { titulo: "Composición Photoshop 02", src: "imagenes/imagenes/photoshop2.png" },
                { titulo: "Composición Photoshop 03", src: "imagenes/imagenes/photoshop3.png" },
                { titulo: "Composición Photoshop 04", src: "imagenes/imagenes/photoshop4.png" }
            ]
        },
        {
            nombre: "Clip Studio Paint",
            icono: "imagenes/imagenes/clipstudio.png",
            descripcion: "Ilustración digital, dibujo y animación cuadro a cuadro.",
            trabajos: [
                { titulo: "Ilustración csp 01", src: "imagenes/imagenes/csp1.png" },
                { titulo: "Ilustración csp 02", src: "imagenes/imagenes/csp2.png" },
                { titulo: "Ilustración csp 03", src: "imagenes/imagenes/csp3.png" }
            ]
        },
        {
            nombre: "CorelDRAW",
            icono: "imagenes/imagenes/corel.png",
            descripcion: "Diseño vectorial, logotipos y piezas gráficas.",
            trabajos: [
                { titulo: "Diseño Vectorial 01", src: "imagenes/imagenes/corel1.png.jpg" },
                { titulo: "Diseño Vectorial 02", src: "imagenes/imagenes/corel2.png" },
                { titulo: "Diseño Vectorial 03", src: "imagenes/imagenes/corel3.png" }
            ]
        },
        {
            nombre: "Adobe Lightroom",
            icono: "imagenes/imagenes/lightroom.png",
            descripcion: "Revelado digital y corrección de color.",
            trabajos: [
                { titulo: "Edición Lightroom 01", src: "imagenes/imagenes/ligthroom1.png" },
                { titulo: "Edición Lightroom 02", src: "imagenes/imagenes/lightroom2.png" },
                { titulo: "Edición Lightroom 03", src: "imageness/imagenes/lightroom3.png" }
            ]
        },
        {
            nombre: "After Effects",
            icono: "imagenes/imagenes/after.png",
            descripcion: "Edición de video, composición y motion graphics.",
            trabajos: [
                { titulo: "Motion Graphics 01", src: "imagenes/imagenes/after.png" }
            ]
        },
        {
            nombre: "Adobe Audition",
            icono: "imagenes/imagenes/audition.png",
            descripcion: "Edición, limpieza y mezcla de audio.",
            trabajos: [
                { titulo: "Proyecto de Audio 01", src: "imagenes/imagenes/audition.png" }
            ]
        },
        {
            nombre: "Blender",
            icono: "imagenes/imagenes/blender.png",
            descripcion: "Modelado 3D, iluminación y entornos atmosféricos.",
            trabajos: [
                { titulo: "Render 3D 01 - Sherarooms", src: "imagenes/video/sherarooms.mp4" },
                { titulo: "Render 3D 02 - Backroom", src: "imagenes/video/backroom.mp4" }
            ]
        },
        {
            nombre: "Adobe Illustrator",
            icono: "imagenes/imagenes/ilustrator.png",
            descripcion: "Ilustración vectorial e identidad visual.",
            trabajos: [
                { titulo: "Vector Illustrator 01", src: "imagenes/imagenes/ilustrator.png" }
            ]
        },
        {
            nombre: "Relleno",
            icono: "imagenes/imagenes/barrera.png",
            descripcion: "Relleno.",
            trabajos: [
                { titulo: "Muestra 01", src: "imagenes/imagenes/barrera.png" }
            ]
        }, ,
        {
            nombre: "CLAUDE",
            icono: "imagenes/gifs/claude.gif",
            descripcion: "DESARROLLO DE SOFTWARE",
            esClaude: true,
            gifMuerte: "imagenes/gifs/muerto.gif",
            sonidoMuerte: "imagenes/sonidos/muerte.wav",
            urlDestino: "ingenieria-de-software.html",
            duracionMs: 1200,
            trabajos: [
                { titulo: "Muestra 01", src: "imagenes/gifs/claude.gif" }
            ]
        }
    ];

    // Posición 26 tercera fila
    aplicaciones[26] = {
        nombre: "Ire",
        icono: "imagenes/gifs/ire.gif",
        descripcion: "???",
        esIre: true
    };
    const totalCasillas = 27;
    const contenedorSlots = document.getElementById("inventario-slots");
    const tooltip = document.getElementById("mc-tooltip");
    const visorImg = document.getElementById("visor-img");
    const visorNombre = document.getElementById("visor-nombre");
    const visorDesc = document.getElementById("visor-desc");

    const libroAppTitulo = document.getElementById("libro-app-titulo");
    const libroPaginacion = document.getElementById("libro-paginacion");
    const libroMarcoImagen = document.getElementById("libro-marco-imagen");
    const libroTrabajoImg = document.getElementById("libro-trabajo-img");
    const libroTrabajoTitulo = document.getElementById("libro-trabajo-titulo");
    const btnPrev = document.getElementById("btn-prev-trabajo");
    const btnNext = document.getElementById("btn-next-trabajo");

    const modalZoom = document.getElementById("modal-zoom");
    const modalZoomImg = document.getElementById("modal-zoom-img");
    const modalZoomCaption = document.getElementById("modal-zoom-caption");
    const btnCerrarZoom = document.getElementById("btn-cerrar-zoom");

    if (!contenedorSlots) return;
    contenedorSlots.innerHTML = "";
    let libroTrabajoVideo = document.getElementById("libro-trabajo-video");
    if (!libroTrabajoVideo && libroMarcoImagen) {
        libroTrabajoVideo = document.createElement("video");
        libroTrabajoVideo.id = "libro-trabajo-video";
        libroTrabajoVideo.autoplay = true;
        libroTrabajoVideo.loop = true;
        libroTrabajoVideo.muted = true;
        libroTrabajoVideo.playsInline = true;
        Object.assign(libroTrabajoVideo.style, {
            display: "none",
            width: "100%",
            height: "100%",
            objectFit: "contain"
        });
        libroMarcoImagen.insertBefore(libroTrabajoVideo, libroMarcoImagen.firstChild);
    }
    const modalZoomCaja = document.querySelector(".modal-zoom-caja");
    let modalZoomVideo = document.getElementById("modal-zoom-video");
    if (!modalZoomVideo && modalZoomCaja && modalZoomImg) {
        modalZoomVideo = document.createElement("video");
        modalZoomVideo.id = "modal-zoom-video";
        modalZoomVideo.controls = true;
        modalZoomVideo.playsInline = true;
        Object.assign(modalZoomVideo.style, {
            display: "none",
            maxWidth: "86vw",
            maxHeight: "76vh",
            objectFit: "contain",
            border: "2px solid #141210",
            backgroundColor: "#141210"
        });
        modalZoomCaja.insertBefore(modalZoomVideo, modalZoomImg.nextSibling);
    }
    let temporizadorSonidoLibro = null;

    function reproducirSonidoAleatorio(listaSonidos) {
        if (!listaSonidos || listaSonidos.length === 0) return;
        const indiceAleatorio = Math.floor(Math.random() * listaSonidos.length);
        const audio = new Audio(listaSonidos[indiceAleatorio]);
        audio.volume = 0.7;
        audio.play().catch(() => { });
    }

    let inventarioVacio = false;
    let slotActivoPrevio = null;

    function alternarInventarioIre() {
        reproducirSonidoAleatorio(sonidosRayo);
        inventarioVacio = !inventarioVacio;

        if (tooltip) tooltip.style.display = "none";

        const casillas = document.querySelectorAll(".slot-item");

        if (inventarioVacio) {
            slotActivoPrevio = document.querySelector(".slot-item.activo");
            if (slotActivoPrevio) slotActivoPrevio.classList.remove("activo");
        } else if (slotActivoPrevio) {
            slotActivoPrevio.classList.add("activo");
        }

        casillas.forEach((casilla, index) => {
            if (index === 26) return;

            const contenido = casilla.querySelector("img");
            if (contenido) {
                contenido.style.visibility = inventarioVacio ? "hidden" : "visible";
                casilla.style.pointerEvents = inventarioVacio ? "none" : "auto";
            }
        });
    }

    let secuenciaClaudeActiva = false;

    function ejecutarMuerteClaude(app) {
        if (secuenciaClaudeActiva) return;
        secuenciaClaudeActiva = true;

        if (tooltip) tooltip.style.display = "none";

        //Pantalla negra
        const pantallaMuerte = document.createElement("div");
        pantallaMuerte.id = "telon-muerte-claude";
        Object.assign(pantallaMuerte.style, {
            position: "fixed",
            inset: "0",
            backgroundColor: "#000000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: "99999",
            pointerEvents: "all"
        });

        //GIF de muerte en el centro
        if (app.gifMuerte) {
            const imgMuerte = document.createElement("img");
            imgMuerte.src = `${app.gifMuerte}?t=${Date.now()}`;
            imgMuerte.alt = "Claude muerto";
            Object.assign(imgMuerte.style, {
                width: "128px",
                height: "128px",
                objectFit: "contain",
                imageRendering: "pixelated"
            });
            pantallaMuerte.appendChild(imgMuerte);
        }

        document.body.appendChild(pantallaMuerte);

        //Sonido de muerte al instante
        if (app.sonidoMuerte) {
            const audio = new Audio(app.sonidoMuerte);
            audio.volume = 0.8;
            audio.play().catch(() => { });
        }


        setTimeout(() => {
            window.location.href = app.urlDestino;
        }, app.duracionMs || 1800);
    }

    window.addEventListener("pageshow", () => {
        secuenciaClaudeActiva = false;
        const telon = document.getElementById("telon-muerte-claude");
        if (telon) telon.remove();
    });

    function esVideo(ruta) {
        return /\.(mp4|webm|ogg|mov)$/i.test(ruta || "");
    }

    let appSeleccionada = aplicaciones[0];
    let indiceTrabajo = 0;

    function mostrarMedia(imgEl, videoEl, ruta, titulo) {
        if (esVideo(ruta) && videoEl) {
            imgEl.style.display = "none";
            imgEl.removeAttribute("src");

            videoEl.style.display = "block";
            videoEl.src = ruta;
            videoEl.load();
            videoEl.play().catch(() => { });
            return;
        }

        if (videoEl) {
            videoEl.pause();
            videoEl.removeAttribute("src");
            videoEl.style.display = "none";
        }
        imgEl.style.display = "block";
        imgEl.src = ruta;
        imgEl.alt = titulo;
    }

    function renderizarLibro() {
        if (!appSeleccionada) return;
        const lista = appSeleccionada.trabajos || [];
        libroAppTitulo.textContent = appSeleccionada.nombre;

        if (libroTrabajoVideo) {
            libroTrabajoVideo.pause();
        }

        if (lista.length === 0) {
            libroPaginacion.textContent = "0 / 0";
            libroTrabajoImg.style.display = "none";
            if (libroTrabajoVideo) {
                libroTrabajoVideo.removeAttribute("src");
                libroTrabajoVideo.style.display = "none";
            }
            libroTrabajoTitulo.textContent = "Sin trabajos aún";
            btnPrev.disabled = true;
            btnNext.disabled = true;
            return;
        }

        const actual = lista[indiceTrabajo];
        libroPaginacion.textContent = `${indiceTrabajo + 1} / ${lista.length}`;
        libroTrabajoTitulo.textContent = actual.titulo;
        mostrarMedia(libroTrabajoImg, libroTrabajoVideo, actual.src, actual.titulo);

        btnPrev.disabled = indiceTrabajo === 0;
        btnNext.disabled = indiceTrabajo >= lista.length - 1;
    }

    function seleccionarApp(app, slotElemento, conSonido = true) {
        appSeleccionada = app;
        indiceTrabajo = 0;

        document.querySelectorAll(".slot-item.activo").forEach((el) => {
            el.classList.remove("activo");
        });
        if (slotElemento) slotElemento.classList.add("activo");

        if (visorImg) visorImg.src = app.icono;
        if (visorNombre) visorNombre.textContent = app.nombre;
        if (visorDesc) visorDesc.textContent = app.descripcion;

        renderizarLibro();

        if (conSonido) {
            reproducirSonidoAleatorio(sonidosClickApp);
            if (temporizadorSonidoLibro) clearTimeout(temporizadorSonidoLibro);
            temporizadorSonidoLibro = setTimeout(() => {
                reproducirSonidoAleatorio(sonidosLibro);
            }, 2000);
        }
    }

    for (let i = 0; i < totalCasillas; i++) {
        const slot = document.createElement("div");
        slot.className = "slot-item";

        const app = aplicaciones[i];
        if (app) {
            slot.classList.add("ocupado");

            const img = document.createElement("img");
            img.src = app.icono;
            img.alt = app.nombre;
            slot.appendChild(img);

            slot.addEventListener("mouseenter", () => {
                if (!tooltip) return;
                tooltip.textContent = app.nombre;
                tooltip.style.display = "block";
            });

            slot.addEventListener("mousemove", (e) => {
                if (!tooltip) return;
                tooltip.style.left = `${e.clientX + 14}px`;
                tooltip.style.top = `${e.clientY - 28}px`;
            });

            slot.addEventListener("mouseleave", () => {
                if (!tooltip) return;
                tooltip.style.display = "none";
            });

            slot.addEventListener("click", () => {
                if (app.esIre) {
                    alternarInventarioIre();
                    return;
                }
                if (app.esClaude && appSeleccionada && appSeleccionada.esClaude) {
                    ejecutarMuerteClaude(app);
                    return;
                }
                seleccionarApp(app, slot);
            });

            if (i === 0) {
                seleccionarApp(app, slot, false);
            }
        }

        contenedorSlots.appendChild(slot);
    }

    function cerrarModalZoom() {
        if (!modalZoom) return;
        modalZoom.classList.add("oculto");
        if (modalZoomVideo) {
            modalZoomVideo.pause();
            modalZoomVideo.removeAttribute("src");
            modalZoomVideo.style.display = "none";
        }
        if (libroTrabajoVideo && libroTrabajoVideo.style.display === "block") {
            libroTrabajoVideo.play().catch(() => { });
        }
    }

    btnPrev?.addEventListener("click", () => {
        if (indiceTrabajo > 0) {
            indiceTrabajo--;
            renderizarLibro();
            reproducirSonidoAleatorio(sonidosLibro);
        }
    });

    btnNext?.addEventListener("click", () => {
        const lista = appSeleccionada?.trabajos || [];
        if (indiceTrabajo < lista.length - 1) {
            indiceTrabajo++;
            renderizarLibro();
            reproducirSonidoAleatorio(sonidosLibro);
        }
    });

    libroMarcoImagen?.addEventListener("click", () => {
        const lista = appSeleccionada?.trabajos || [];
        const actual = lista[indiceTrabajo];
        if (!actual || !modalZoom) return;

        if (libroTrabajoVideo) {
            libroTrabajoVideo.pause();
        }
        mostrarMedia(modalZoomImg, modalZoomVideo, actual.src, actual.titulo);
        modalZoomCaption.textContent = `${appSeleccionada.nombre} — ${actual.titulo}`;
        modalZoom.classList.remove("oculto");
    });

    btnCerrarZoom?.addEventListener("click", cerrarModalZoom);
    modalZoom?.addEventListener("click", (e) => {
        if (e.target === modalZoom) cerrarModalZoom();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modalZoom && !modalZoom.classList.contains("oculto")) {
            cerrarModalZoom();
        }
    });
})();
