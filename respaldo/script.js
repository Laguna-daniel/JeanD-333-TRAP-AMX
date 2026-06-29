document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;

    const themeBtn = document.getElementById("theme-toggle");

    const audio = document.getElementById("ambient-audio");

    const audioBtn = document.getElementById("ambient-audio-btn");

    // ==============================
    // CONFIGURACIÓN
    // ==============================

    audio.volume = 0.18;

    // ==============================
    // MODO OSCURO
    // ==============================

    if (localStorage.getItem("theme") === "dark") {

        body.classList.add("dark-mode");

    }

    themeBtn.addEventListener("click", () => {

        body.classList.toggle("dark-mode");

        localStorage.setItem(

            "theme",

            body.classList.contains("dark-mode")

                ? "dark"

                : "light"

        );

    });

    // ==============================
    // ICONO DEL AUDIO
    // ==============================

    function updateAudioIcon() {

        audioBtn.innerHTML = audio.paused

            ? '<i class="fas fa-volume-mute"></i>'

            : '<i class="fas fa-volume-up"></i>';

    }

    // ==============================
    // REPRODUCCIÓN SUAVE
    // ==============================

    function fadeVolume(target) {

        const step = target > audio.volume ? 0.02 : -0.02;

        const interval = setInterval(() => {

            audio.volume += step;

            if (

                (step > 0 && audio.volume >= target) ||

                (step < 0 && audio.volume <= target)

            ) {

                audio.volume = target;

                clearInterval(interval);

            }

        }, 40);

    }

    // ==============================
    // PRIMERA INTERACCIÓN
    // ==============================

    function startAmbient() {

        audio.play()

            .then(() => {

                fadeVolume(0.18);

                updateAudioIcon();

            })

            .catch(() => {});

        document.removeEventListener(

            "click",

            startAmbient

        );

    }

    document.addEventListener(

        "click",

        startAmbient,

        { once: true }

    );

    // ==============================
    // BOTÓN AUDIO
    // ==============================

    audioBtn.addEventListener("click", e => {

        e.stopPropagation();

        if (audio.paused) {

            audio.play();

            fadeVolume(0.18);

        }

        else {

            fadeVolume(0);

            setTimeout(() => {

                audio.pause();

                audio.volume = 0.18;

            }, 600);

        }

        updateAudioIcon();

    });

});