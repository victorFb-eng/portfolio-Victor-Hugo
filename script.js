const modal = document.getElementById("modalImagem");
const imagem = document.getElementById("imagemGrande");
const video = document.getElementById("videoGrande");

function abrirImagem(src) {
    video.pause();
    video.style.display = "none";
    imagem.src = src;
    imagem.style.display = "block";
    modal.style.display = "flex";
}

function abrirVideo(src) {
    imagem.style.display = "none";
    video.src = src;
    video.style.display = "block";
    modal.style.display = "flex";
    video.play();
}

function fecharImagem() {
    modal.style.display = "none";
    video.pause();
}

// fecha com a tecla Esc
document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && modal) fecharImagem();
});
