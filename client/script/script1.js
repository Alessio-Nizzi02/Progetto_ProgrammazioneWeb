// HELPER: Mostra notifica toast animata
function mostraToast(testo) {
    let toast = document.getElementById("toast-metropolis");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast-metropolis";
        toast.className = "toast-metropolis";
        document.body.appendChild(toast);
    }

    toast.textContent = testo;
    // Forza il reflow per riavviare l'animazione se già visibile
    void toast.offsetWidth;
    toast.classList.add("visibile");

    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
        toast.classList.remove("visibile");
    }, 3500);
}

// 1. CAMBIO SCHEDA LOGIN / REGISTRATI
function cambiaScheda(tipo) {
    const formLogin = document.getElementById("form-login");
    const formRegistrati = document.getElementById("form-registrati");
    const tabLogin = document.getElementById("login");
    const tabRegistrati = document.getElementById("registrati");
    const msgAuth = document.getElementById("messaggio-auth");

    if (!formLogin || !formRegistrati) return;
    if (msgAuth) msgAuth.textContent = ""; // Pulisce eventuali errori precedenti

    if (tipo === "login") {
        formLogin.style.display = "flex";
        formRegistrati.style.display = "none";
        tabLogin.classList.add("active");
        tabRegistrati.classList.remove("active");
    } else {
        formLogin.style.display = "none";
        formRegistrati.style.display = "flex";
        tabRegistrati.classList.add("active");
        tabLogin.classList.remove("active");
    }
}

// 2. LOGICA AL CARICAMENTO DELLA PAGINA
document.addEventListener("DOMContentLoaded", () => {
    // Mostra eventuale toast salvato prima di un cambio pagina
    const toastInCoda = sessionStorage.getItem("toastMessaggio");
    if (toastInCoda) {
        mostraToast(toastInCoda);
        sessionStorage.removeItem("toastMessaggio");
    }

    const utenteLoggato = JSON.parse(localStorage.getItem("utenteLoggato"));
    const msgAuth = document.getElementById("messaggio-auth");

    // --- A. AGGIORNA MENU HEADER ---
    const linkLogin = document.querySelector('nav ul li a[href="login.html"]');
    if (utenteLoggato && linkLogin) {
        linkLogin.textContent = `Esci (${utenteLoggato.nome})`;
        linkLogin.href = "#";
        linkLogin.addEventListener("click", (e) => {
            e.preventDefault();
            localStorage.removeItem("utenteLoggato");
            sessionStorage.setItem("toastMessaggio", "Logout effettuato. A presto!");
            window.location.href = "index.html";
        });
    }

    // --- B. GESTIONE REGISTRAZIONE ---
    const formRegistrati = document.getElementById("form-registrati");
    if (formRegistrati) {
        formRegistrati.addEventListener("submit", (e) => {
            e.preventDefault();
            const inputs = formRegistrati.querySelectorAll("input");
            const nuovoUtente = {
                nome: inputs[0].value.trim(),
                cognome: inputs[1].value.trim(),
                email: inputs[2].value.trim().toLowerCase(),
                password: inputs[3].value
            };

            const utenti = JSON.parse(localStorage.getItem("utentiMetropolis")) || [];
            if (utenti.some(u => u.email === nuovoUtente.email)) {
                if (msgAuth) msgAuth.textContent = "Esiste già un account registrato con questa email.";
                return;
            }

            utenti.push(nuovoUtente);
            localStorage.setItem("utentiMetropolis", JSON.stringify(utenti));
            localStorage.setItem("utenteLoggato", JSON.stringify(nuovoUtente));

            sessionStorage.setItem("toastMessaggio", `Benvenuto in Metropolis, ${nuovoUtente.nome}!`);
            window.location.href = "corsi.html";
        });
    }

    // --- C. GESTIONE LOGIN ---
    const formLogin = document.getElementById("form-login");
    if (formLogin) {
        formLogin.addEventListener("submit", (e) => {
            e.preventDefault();
            const inputs = formLogin.querySelectorAll("input");
            const email = inputs[0].value.trim().toLowerCase();
            const password = inputs[1].value;

            const utenti = JSON.parse(localStorage.getItem("utentiMetropolis")) || [];
            const utenteTrovato = utenti.find(u => u.email === email && u.password === password);

            if (utenteTrovato) {
                localStorage.setItem("utenteLoggato", JSON.stringify(utenteTrovato));
                sessionStorage.setItem("toastMessaggio", `Bentornato, ${utenteTrovato.nome}!`);
                window.location.href = "corsi.html";
            } else {
                if (msgAuth) {
                    msgAuth.textContent = "Email o password non corretti. Registrati se non hai ancora un account.";
                }
            }
        });
    }

    // --- D. SBLOCCO PRENOTAZIONI (corsi.html) ---
    const boxLoggato = document.getElementById("loggato");
    const boxNonLoggato = document.getElementById("non-loggato");

    if (boxLoggato) {
        if (utenteLoggato) {
            boxLoggato.style.display = "block";
            if (boxNonLoggato) boxNonLoggato.style.display = "none";

            const saluto = document.getElementById("nome-utente");
            if (saluto) saluto.textContent = utenteLoggato.nome;

            const btnPrenota = boxLoggato.querySelector("button, .button");
            const selectCorso = document.getElementById("sceltacorso");
            const esito = document.getElementById("esito-prenotazione");

            if (btnPrenota && selectCorso) {
                btnPrenota.addEventListener("click", (e) => {
                    e.preventDefault();
                    const corsoScelto = selectCorso.options[selectCorso.selectedIndex].text;
                    localStorage.setItem("ultimaPrenotazione", corsoScelto);

                    if (esito) {
                        esito.textContent = `Hai prenotato una prova per: ${corsoScelto}`;
                    }
                    mostraToast(`Prenotazione confermata: ${corsoScelto}`);
                });
            }
        } else {
            boxLoggato.style.display = "none";
            if (boxNonLoggato) boxNonLoggato.style.display = "block";
        }
    }

    // --- E. ANIMAZIONI GALLERIA HOME ---
    const elementiAnimati = document.querySelectorAll(".entrata1, .entrata2");
    if (elementiAnimati.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("entrata");
                }
            });
        }, { threshold: 0.05 });

        elementiAnimati.forEach(el => observer.observe(el));
    }
});