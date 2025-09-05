document.getElementById("btnInfo").addEventListener("click", function() {
    alert("Estas son las últimas noticias tecnológicas seleccionadas para ti 🚀");
    this.style.transform = "rotate(5deg) scale(1.2)";
    setTimeout(() => {
        this.style.transform = "rotate(0) scale(1)";
    }, 400);
});
