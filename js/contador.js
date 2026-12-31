(() => {
    // CONFIGURACIÓN
    const FECHA_OBJETIVO = new Date("2027-12-28T00:10:12-05:00");
    const RUTA_IMAGEN_BOTON = "imagenes/imagenes/boton.png";
    const RUTA_IMAGEN_INTRO = "imagenes/imagenes/muerto.png";
    const INTRO_APARECER_MS = 5000;
    const INTRO_PAUSA_MS = 0;
    const INTRO_DESAPARECER_MS = 5000;
    const RUTA_SONIDO_CLICK = "imagenes/sonidos/click.mp3";
    const RUTA_SONIDO_TICK = "imagenes/sonidos/tick.mp3";
    const RUTA_SONIDO_FINAL = "imagenes/sonidos/final.mp3";
    const DURACION_HUNDIR_MS = 160;
    const VOLUMEN_TICK = 0.75;
    const INICIO_SEG = 0;
    const VACIO_FINAL_SEG = 1.0;
    const INTERVALO_FIJO_SEG = 0;

    const pantallaBoton = document.getElementById("pantalla-boton");
    const pantallaIntro = document.getElementById("pantalla-intro");
    const imgIntro = document.getElementById("img-intro");
    const btnMc = document.getElementById("btn-mc");
    const pantallaContador = document.getElementById("pantalla-contador");
    const tablero = document.querySelector(".tablero-tiempo");
    const etiqueta = document.querySelector(".contador-etiqueta");

    const campos = {
        anos: document.getElementById("t-anos"),
        meses: document.getElementById("t-meses"),
        semanas: document.getElementById("t-semanas"),
        dias: document.getElementById("t-dias"),
        horas: document.getElementById("t-horas"),
        minutos: document.getElementById("t-minutos"),
        segundos: document.getElementById("t-segundos")
    };

    const requeridos = {
        "pantalla-boton": pantallaBoton,
        "btn-mc": btnMc,
        "pantalla-contador": pantallaContador,
        ".tablero-tiempo": tablero,
        "t-anos": campos.anos,
        "t-meses": campos.meses,
        "t-semanas": campos.semanas,
        "t-dias": campos.dias,
        "t-horas": campos.horas,
        "t-minutos": campos.minutos,
        "t-segundos": campos.segundos
    };

    const faltantes = Object.entries(requeridos)
        .filter(([, el]) => !el)
        .map(([nombre]) => nombre);

    if (faltantes.length > 0) {
        console.error("Faltan estos IDs/clases en el HTML:", faltantes);
        return;
    }

    let botonMostrado = false;

    function mostrarBotonInicio() {
        if (botonMostrado) return;
        botonMostrado = true;
        if (pantallaIntro) pantallaIntro.classList.add("oculto");
        pantallaBoton.classList.remove("oculto");
        pantallaBoton.classList.add("aparecer-boton");
    }

    function reproducirIntro() {
        if (!pantallaIntro || !imgIntro || !RUTA_IMAGEN_INTRO) {
            mostrarBotonInicio();
            return;
        }

        let animacionIniciada = false;
        let timeoutEspera = setTimeout(() => {
            if (!animacionIniciada) {
                console.warn("La imagen de intro tardó demasiado en cargar:", RUTA_IMAGEN_INTRO);
                mostrarBotonInicio();
            }
        }, 8000);

        function iniciarSecuencia() {
            if (animacionIniciada || botonMostrado) return;
            animacionIniciada = true;
            clearTimeout(timeoutEspera);

            imgIntro.style.opacity = "0";
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    imgIntro.style.transition = `opacity ${INTRO_APARECER_MS}ms ease-in-out`;
                    imgIntro.style.opacity = "1";

                    setTimeout(() => {
                        imgIntro.style.transition = `opacity ${INTRO_DESAPARECER_MS}ms ease-in-out`;
                        imgIntro.style.opacity = "0";

                        setTimeout(mostrarBotonInicio, INTRO_DESAPARECER_MS);
                    }, INTRO_APARECER_MS + INTRO_PAUSA_MS);
                });
            });
        }

        imgIntro.addEventListener("load", iniciarSecuencia, { once: true });
        imgIntro.addEventListener("error", () => {
            console.error("No se pudo cargar la imagen de intro (404 o ruta mal):", RUTA_IMAGEN_INTRO);
            clearTimeout(timeoutEspera);
            mostrarBotonInicio();
        }, { once: true });
        imgIntro.src = RUTA_IMAGEN_INTRO;

        if (imgIntro.complete && imgIntro.naturalWidth > 0) {
            iniciarSecuencia();
        }
    }

    reproducirIntro();

    function activarRespaldoBoton() {
        btnMc.innerHTML = "";
        btnMc.classList.add("sin-imagen");
        btnMc.textContent = "PRESIONAR";
    }

    if (!RUTA_IMAGEN_BOTON) {
        activarRespaldoBoton();
    } else {
        const img = document.createElement("img");
        img.src = RUTA_IMAGEN_BOTON;
        img.alt = "Botón de Minecraft";
        img.onerror = activarRespaldoBoton;
        btnMc.appendChild(img);
    }

    let audioCtx = null;

    function crearAudio(ruta, volumen = 1) {
        if (!ruta) return null;
        const audio = new Audio(ruta);
        audio.preload = "auto";
        audio.volume = volumen;
        return audio;
    }

    const sonidoClickReal = crearAudio(RUTA_SONIDO_CLICK, 1.0);
    const sonidoFinalReal = crearAudio(RUTA_SONIDO_FINAL, 1.0);
    const pistasTick = RUTA_SONIDO_TICK
        ? [crearAudio(RUTA_SONIDO_TICK, VOLUMEN_TICK), crearAudio(RUTA_SONIDO_TICK, VOLUMEN_TICK)]
        : [];
    const pistaEnUso = [false, false];

    if (pistasTick[0]) {
        pistasTick[0].addEventListener("loadedmetadata", () => {
            console.log("Duración real de tick.mp3:", pistasTick[0].duration.toFixed(3), "s");
        }, { once: true });
    }

    let turno = 0;
    let timerLoop = null;
    let intervaloRespaldo = null;
    let loopActivo = false;
    let falloMp3 = false;

    function asegurarContexto() {
        const AudioContexto = window.AudioContext || window.webkitAudioContext;
        if (!AudioContexto) return null;
        if (!audioCtx) audioCtx = new AudioContexto();
        if (audioCtx.state === "suspended") {
            audioCtx.resume().catch(() => { });
        }
        return audioCtx;
    }

    function reproducirClickRespaldo() {
        if (!audioCtx || audioCtx.state !== "running") return;
        const ahora = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const ganancia = audioCtx.createGain();

        osc.type = "square";
        osc.frequency.setValueAtTime(680, ahora);
        osc.frequency.exponentialRampToValueAtTime(240, ahora + 0.04);
        ganancia.gain.setValueAtTime(0.12, ahora);
        ganancia.gain.exponentialRampToValueAtTime(0.001, ahora + 0.045);

        osc.connect(ganancia);
        ganancia.connect(audioCtx.destination);
        osc.start(ahora);
        osc.stop(ahora + 0.05);
    }

    function reproducirClickBoton() {
        if (sonidoClickReal) {
            sonidoClickReal.currentTime = 0;
            sonidoClickReal.play().catch(reproducirClickRespaldo);
        } else {
            reproducirClickRespaldo();
        }
    }

    function reproducirTickRespaldo() {
        if (!audioCtx || audioCtx.state !== "running") return;
        const ahora = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const ganancia = audioCtx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, ahora);
        osc.frequency.exponentialRampToValueAtTime(180, ahora + 0.045);
        ganancia.gain.setValueAtTime(0.1, ahora);
        ganancia.gain.exponentialRampToValueAtTime(0.001, ahora + 0.055);

        osc.connect(ganancia);
        ganancia.connect(audioCtx.destination);
        osc.start(ahora);
        osc.stop(ahora + 0.06);
    }

    function iniciarTickRespaldo() {
        detenerLoopTick();
        const cadaMs = INTERVALO_FIJO_SEG > 0 ? INTERVALO_FIJO_SEG * 1000 : 2000;
        reproducirTickRespaldo();
        intervaloRespaldo = setInterval(reproducirTickRespaldo, cadaMs);
    }

    function calcularEsperaSeg(audio) {
        if (INTERVALO_FIJO_SEG > 0) return INTERVALO_FIJO_SEG;
        const d = audio.duration;
        if (Number.isFinite(d) && d > 0) {
            return Math.max(0.15, (d - INICIO_SEG) - VACIO_FINAL_SEG);
        }
        return Math.max(0.5, 3.0 - INICIO_SEG - VACIO_FINAL_SEG);
    }

    function dispararSiguienteTick() {
        if (!loopActivo || falloMp3) return;

        const idx = turno;
        const actual = pistasTick[idx];
        turno = 1 - turno;

        pistaEnUso[idx] = true;
        actual.muted = false;
        actual.volume = VOLUMEN_TICK;

        if (INICIO_SEG > 0 || actual.currentTime > 0) {
            try { actual.currentTime = INICIO_SEG; } catch (e) { }
        }

        actual.play().catch(() => {
            if (!loopActivo) return;
            falloMp3 = true;
            iniciarTickRespaldo();
        });

        const esperaMs = calcularEsperaSeg(actual) * 1000;
        timerLoop = setTimeout(dispararSiguienteTick, esperaMs);
    }

    function iniciarLoopTick() {
        detenerLoopTick();

        if (pistasTick.length === 2 && !falloMp3) {
            loopActivo = true;
            turno = 0;
            dispararSiguienteTick();
        } else {
            iniciarTickRespaldo();
        }
    }

    function detenerLoopTick() {
        loopActivo = false;
        pistaEnUso[0] = false;
        pistaEnUso[1] = false;

        if (timerLoop) {
            clearTimeout(timerLoop);
            timerLoop = null;
        }
        if (intervaloRespaldo) {
            clearInterval(intervaloRespaldo);
            intervaloRespaldo = null;
        }

        pistasTick.forEach((audio) => {
            audio.pause();
            try { audio.currentTime = 0; } catch (e) { }
        });
    }

    function reproducirFinalRespaldo() {
        if (!audioCtx || audioCtx.state !== "running") return;
        const ahora = audioCtx.currentTime;
        [220, 165, 110].forEach((freq, i) => {
            const inicio = ahora + i * 0.18;
            const osc = audioCtx.createOscillator();
            const ganancia = audioCtx.createGain();

            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(freq, inicio);
            ganancia.gain.setValueAtTime(0.12, inicio);
            ganancia.gain.exponentialRampToValueAtTime(0.001, inicio + 0.35);

            osc.connect(ganancia);
            ganancia.connect(audioCtx.destination);
            osc.start(inicio);
            osc.stop(inicio + 0.38);
        });
    }

    function reproducirFinal() {
        if (sonidoFinalReal) {
            sonidoFinalReal.currentTime = 0;
            sonidoFinalReal.play().catch(reproducirFinalRespaldo);
        } else {
            reproducirFinalRespaldo();
        }
    }

    function sumarMesesSeguro(base, cantidad) {
        const diaOriginal = base.getDate();
        const copia = new Date(base.getTime());
        copia.setDate(1);
        copia.setMonth(copia.getMonth() + cantidad);
        const ultimoDia = new Date(copia.getFullYear(), copia.getMonth() + 1, 0).getDate();
        copia.setDate(Math.min(diaOriginal, ultimoDia));
        return copia;
    }

    function calcularRestante(ahora, destino) {
        if (destino <= ahora) {
            return {
                anos: 0, meses: 0, semanas: 0, dias: 0,
                horas: 0, minutos: 0, segundos: 0, terminado: true
            };
        }

        let anos = destino.getFullYear() - ahora.getFullYear();
        while (anos > 0 && sumarMesesSeguro(ahora, anos * 12) > destino) {
            anos -= 1;
        }
        const trasAnos = sumarMesesSeguro(ahora, anos * 12);

        let meses =
            (destino.getFullYear() - trasAnos.getFullYear()) * 12 +
            (destino.getMonth() - trasAnos.getMonth());
        while (meses > 0 && sumarMesesSeguro(trasAnos, meses) > destino) {
            meses -= 1;
        }
        const trasMeses = sumarMesesSeguro(trasAnos, meses);

        let totalSeg = Math.floor(Math.max(0, destino.getTime() - trasMeses.getTime()) / 1000);

        const semanas = Math.floor(totalSeg / (7 * 86400));
        totalSeg %= 7 * 86400;

        const dias = Math.floor(totalSeg / 86400);
        totalSeg %= 86400;

        const horas = Math.floor(totalSeg / 3600);
        totalSeg %= 3600;

        const minutos = Math.floor(totalSeg / 60);
        const segundos = totalSeg % 60;

        return { anos, meses, semanas, dias, horas, minutos, segundos, terminado: false };
    }

    function dosDigitos(n) {
        return String(n).padStart(2, "0");
    }

    function pulsarSegundo() {
        campos.segundos.classList.remove("latido");
        void campos.segundos.offsetWidth;
        campos.segundos.classList.add("latido");
    }

    let temporizador = null;
    let ultimoSegundo = null;
    let iniciado = false;
    let revelado = false;

    function actualizar(forzarPulso = false) {
        const r = calcularRestante(new Date(), FECHA_OBJETIVO);

        campos.anos.textContent = dosDigitos(r.anos);
        campos.meses.textContent = dosDigitos(r.meses);
        campos.semanas.textContent = dosDigitos(r.semanas);
        campos.dias.textContent = dosDigitos(r.dias);
        campos.horas.textContent = dosDigitos(r.horas);
        campos.minutos.textContent = dosDigitos(r.minutos);
        campos.segundos.textContent = dosDigitos(r.segundos);

        if (r.terminado) {
            tablero.classList.add("terminado");
            if (etiqueta) etiqueta.textContent = "TIEMPO AGOTADO";
            if (temporizador) clearInterval(temporizador);
            detenerLoopTick();
            reproducirFinal();
            return true;
        }

        const cambioSegundo = ultimoSegundo !== null && r.segundos !== ultimoSegundo;
        if (forzarPulso || cambioSegundo) {
            pulsarSegundo();
        }
        ultimoSegundo = r.segundos;
        return false;
    }

    function mostrarContador() {
        if (revelado) return;
        revelado = true;

        pantallaBoton.classList.add("oculto");
        pantallaContador.classList.remove("oculto");
        pantallaContador.classList.add("activa");

        const terminadoYa = actualizar(true);
        if (!terminadoYa) {
            iniciarLoopTick();
            temporizador = setInterval(() => actualizar(false), 250);
        }
    }

    btnMc.addEventListener("click", () => {
        if (iniciado) return;
        iniciado = true;

        asegurarContexto();
        reproducirClickBoton();
        pistasTick.forEach((audio, idx) => {
            audio.muted = true;
            audio.play().then(() => {
                if (!pistaEnUso[idx]) {
                    audio.pause();
                    try { audio.currentTime = 0; } catch (e) { }
                    audio.muted = false;
                }
            }).catch(() => {
                audio.muted = false;
            });
        });

        btnMc.classList.add("hundir");
        btnMc.addEventListener("animationend", mostrarContador, { once: true });
        setTimeout(mostrarContador, DURACION_HUNDIR_MS + 30);
    });
})();
