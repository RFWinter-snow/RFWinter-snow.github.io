(() => {
    const rutasSonidos = [
        "Imagenes/sonidos/libro1.mp3",
        "Imagenes/sonidos/libro2.mp3",
        "Imagenes/sonidos/libro3.mp3"
    ];

    const audiosPrecargados = rutasSonidos.map((ruta) => {
        const audio = new Audio(ruta);
        audio.preload = "auto";
        return audio;
    });

    const paginas = [
        `
      <div class="hoja-izq">
        <h3>Hola, soy <span class="bonheur-royale-regular firma-presentacion">Ratzel</span></h3>
        <p><small>alias <span class="apodo-tostadora">la Tostadora</span></small></p>
        <p>Estudiante de Diseño y Programación Web, ilustrador y creador de animaciones y entornos 3D.</p>
      </div>
      <div class="hoja-der">
        <h3>Mi Estilo</h3>
        <p>Me gusta unir interfaces con estética de sistema operativo retro junto con arte hecho cuadro a cuadro.</p>
      </div>
    `,
        `
      <div class="hoja-izq">
        <h3>Herramientas</h3>
        <ul>
          <li><strong>Web:</strong> HTML, CSS y JavaScript</li>
          <li><strong>Arte y GIFs:</strong> Clip Studio Paint y Pixel Art</li>
          <li><strong>3D:</strong> Blender y escenas atmosféricas</li>
        </ul>
      </div>
      <div class="hoja-der">
        <h3>Lo que hago</h3>
        <p>Diseño sitios web interactivos, sprites animados a 8 FPS e ilustraciones tradicionales y digitales.</p>
      </div>
    `,
        `
      <div class="hoja-izq">
        <h3>Estado Actual</h3>
        <p><strong>Ubicación:</strong> Lima, Perú</p>
        <p><strong>Proyectos:</strong> Portafolio OS, animaciones y desarrollo web.</p>
      </div>
      <div class="hoja-der">
        <h3>Siguiente Paso</h3>
        <p>NO SÉ OWO</p>
      </div>
    `
    ];

    let paginaActual = 0;

    const contenedor = document.getElementById("contenido-pagina");
    const contador = document.getElementById("contador-pagina");
    const overlay = document.querySelector(".libro-overlay");
    const btnAnt = document.getElementById("btn-pagina-anterior");
    const btnSig = document.getElementById("btn-pagina-siguiente");

    if (!contenedor || !contador || !btnAnt || !btnSig) return;

    function reproducirSonidoAleatorio() {
        if (audiosPrecargados.length === 0) return;
        const indice = Math.floor(Math.random() * audiosPrecargados.length);
        const sonidoClonado = audiosPrecargados[indice].cloneNode();
        sonidoClonado.volume = 1;
        sonidoClonado.play().catch((err) => {
            console.warn("Error al reproducir audio:", err);
        });
    }

    function renderizarPagina(conEfecto = false) {
        const actualizarTexto = () => {
            contenedor.innerHTML = paginas[paginaActual];
            contador.textContent = `Página ${paginaActual + 1} / ${paginas.length}`;
            btnAnt.disabled = paginaActual === 0;
            btnSig.disabled = paginaActual === paginas.length - 1;
        };

        if (!conEfecto || !overlay) {
            actualizarTexto();
            return;
        }

        overlay.classList.add("girando");
        setTimeout(() => {
            actualizarTexto();
            overlay.classList.remove("girando");
        }, 150);
    }

    btnAnt.addEventListener("click", () => {
        if (paginaActual > 0) {
            paginaActual--;
            reproducirSonidoAleatorio();
            renderizarPagina(true);
        }
    });

    btnSig.addEventListener("click", () => {
        if (paginaActual < paginas.length - 1) {
            paginaActual++;
            reproducirSonidoAleatorio();
            renderizarPagina(true);
        }
    });

    renderizarPagina(false);
})();