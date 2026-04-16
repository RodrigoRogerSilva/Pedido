const botaoNao = document.getElementById("nao");
const botaoSim = document.getElementById("sim");
const coracao = document.getElementById("coracao");

botaoNao.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);

  botaoNao.style.position = "absolute";
  botaoNao.style.left = x + "px";
  botaoNao.style.top = y + "px";
});


botaoSim.addEventListener("click", () => {
  
  coracao.style.opacity = "1";
  coracao.style.transform = "translate(-50%, -50%) scale(2)";

  setTimeout(() => {
    coracao.style.transform = "scale(3)";
  }, 300);

  setTimeout(() => {
    coracao.style.opacity = "0";
  }, 800);

  setTimeout(() => {
    window.location.href = "sim.html";
  }, 1200);
});