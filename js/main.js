/* =====================================================================
   ANIMAÇÃO DA LOGO
   Uma bolinha azul percorre algumas conexões da logo, na abertura.
   Para mudar o caminho, edite a lista PONTOS (coordenadas dos nós da
   logo). Para mudar a velocidade, altere DURACAO.
   Para tirar a animação, basta apagar a linha <script src="js/main.js">
   do index.html.
   ===================================================================== */
(function () {
  const svg = document.getElementById("markSvg");
  if (!svg) return;

  const PONTOS = [[98, 15], [117, 85], [74, 138], [123, 205], [181, 221]];
  const DURACAO = "3.2s";

  const caminho = "M" + PONTOS.map(p => p.join(" ")).join("L");
  const ns = "http://www.w3.org/2000/svg";

  const bolinha = document.createElementNS(ns, "circle");
  bolinha.setAttribute("r", "9");
  bolinha.setAttribute("class", "pulse");

  const movimento = document.createElementNS(ns, "animateMotion");
  movimento.setAttribute("dur", DURACAO);
  movimento.setAttribute("repeatCount", "indefinite");
  movimento.setAttribute("path", caminho);

  bolinha.appendChild(movimento);
  svg.appendChild(bolinha);
})();
