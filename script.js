function entrarCarta() {
  document.querySelector(".capa").style.display = "none";
  document.getElementById("carta").style.display = "flex";

  // tocar música ao abrir a carta
  const music = document.getElementById("bg-music");
  music.muted = false;
  music.play().catch(() => {
    console.log("O navegador bloqueou o autoplay, o usuário precisa interagir.");
  });
}
