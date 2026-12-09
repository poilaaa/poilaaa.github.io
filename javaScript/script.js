/*
blocca la barra di scorrimento sulla barra navigazione
*/

document.addEventListener("DOMContentLoaded", function() {

    const barra_nav = document.querySelector(".barra_nav");

    if (!barra_nav) return;

    barra_nav.addEventListener("wheel", function(e) {

        e.preventDefault();

        barra_nav.scrollBy({
            left: e.deltaY * 3,
            behavior: "smooth"
        });

    }, { passive: false });

});