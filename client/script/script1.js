window.addEventListener("load", function() {
    let enterElements = Array.from(document.querySelectorAll(".entrata1, .entrata2"));

    enterElements = checkPosition(enterElements);

    window.addEventListener("scroll", function() {
        if (enterElements.length > 0) {
            enterElements = checkPosition(enterElements);
        }
    });
});

function checkPosition(enterElements) {
    const soglia = window.innerHeight * 0.75;

    return enterElements.filter((item) => {
        const rectTop = item.getBoundingClientRect().top;

        if (rectTop < soglia) {
            item.classList.add("entrata");
            return false; // Rimuove l'elemento da quelli ancora da controllare
        }
        return true; // Lo mantiene in attesa
    });
}