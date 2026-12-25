
const chapters = [
  {
    title: "PAIXÃO À PRIMEIRA VISTA",
    paragraphs: [
      "Eu me lembro vividamente da primeira vez que vi você. Foi no terceiro ano do ensino médio. Você estava rodeada pelos seus amigos e eu achei você muito linda. Porém, pensei: “É areia demais para o meu caminhãozinho, mas quem me dera.”",
      "Na volta para casa, vi você indo embora da escola, com seus fones de ouvido, sua jaqueta azul e sua calça vermelha. Você parecia tão no seu mundo, tão forte, como se nada pudesse atingir você. Era um brilho próprio, algo que me deixou muito admirado.",
      "A partir daí, comecei a observar você de longe. Contei para a Chermont que gostava de você, e ela me apoiou demais, até porque estava no mesmo musical que você.",
      "Demorei meses para conseguir chegar até você. Até que, certo dia, ela me disse que você estava vendendo trufas. Nós fomos até você, e eu estava muito nervoso. Comprei todas as trufas que você tinha e falei que poderia ficar com o troco.",
      "Foi algo simples, mas só de ter falado com você, meu dia já tinha ficado muito melhor."
    ],
    photo: "assets/imagens/foto-capitulo-1.jpg",
  },
  {
    title: "COMO NOS CONHECEMOS",
    paragraphs: [
      "Nós fomos nos falar de verdade durante a Caminhada Alexandrina. Você estava junto da Malu, e eu resolvi aproveitar a oportunidade para finalmente criar coragem e ir falar com você.",
      "Na volta, conversamos muito sobre diversos assuntos e começamos a falar sobre Hollow Knight. Você estava jogando, e eu já tinha zerado o jogo e estava jogando Silksong.",
      "Paramos na praça e ficamos nos balançando nos balanços enquanto conversávamos. Depois que a Malu e a Chermont foram embora, você disse que também já estava indo, e eu me ofereci para deixar você em casa. Fomos andando até lá e nos despedimos.",
      "Esse dia ficou marcado em mim, pois foi a primeira vez que realmente conversamos e passamos um tempo juntos.",
      "Depois disso, continuamos conversando. Saímos para caminhar na praça e quase fomos assaltados (esse dia foi muito doido! Nós corremos na chuva e ficamos encharcados).",
      "Tivemos alguns encontros antes de começarmos a namorar. Lembro que também costumava deixar você em casa. Era sensacional! Nós nos aproximamos de um jeito tão bom e ingênuo."
    ],
    photo: "assets/imagens/foto-capitulo-2.jpg",  
  },
  {
    title: "NOSSO PRIMEIRO ENCONTRO",
    paragraphs: [
      "Lembro-me como se fosse hoje. Nós resolvemos nos encontrar na orla, atrás da Fortaleza de São José. Passamos a tarde conversando, aproveitando o vento e a brisa.",
      "Lembro que você levou limonada, e nós fomos tomando enquanto conversávamos. Aquela tarde foi mágica.",
      "Quando começou a anoitecer, permanecemos por lá. Porém, conforme foi ficando mais tarde, resolvemos ir embora.",
      "Lembro-me de que você estava deitada no gramado. Eu olhava para você, e você olhava de volta para mim, até que comecei a me aproximar e a beijar você. Foi algo tão natural, como se fosse para acontecer.",
      "Nós dissemos que nos amávamos e tivemos nosso primeiro beijo naquele fim de tarde.",
      "Foi um primeiro encontro inesquecível."
    ],
    photo: "assets/imagens/foto-capitulo-3.jpg",   
  },
  {
    title: "PEDIDO DE NAMORO",
    paragraphs: [
      "Eu estava com tudo planejado, mas confesso que ainda estava meio indeciso quanto ao lugar. Porém, nós estávamos indo bastante ao Cais depois das aulas, então resolvi escolher aquele lugar, pois parecia perfeito para te pedir em namoro.",
      "Lembro-me de comprar os buquês e entregar para você na escola. Você estava ensaiando, e não conseguimos passar a tarde juntos, mas aproveitei para deixar um buquê de flores com você, sem contar o que estava planejando.",
      "Como de costume, depois do ensaio, fomos para o Cais. Ficamos conversando e jogando papo fora, até que resolvi começar.",
      "Pedi para que nos levantássemos, falei para você se virar de costas e fechar os olhos. Retirei os anéis do bolso e disse algumas palavras de amor para você.",
      "Depois disso, me ajoelhei, pedi para que você se virasse e abrisse os olhos. Então, finalmente, pedi você em namoro.",
      "Naquele dia, 09/12/2025, começamos oficialmente a nossa história de amor."
    ],
    photo: "assets/imagens/foto-capitulo-4.jpg",   
  },
  {
    title: "COMO ESTAMOS HOJE",
    paragraphs: [
      "Este mês completamos um ano de namoro, e eu queria dizer que, apesar dos problemas, das discussões e dos desentendimentos, conhecer você definitivamente foi uma das melhores coisas que já me aconteceram em toda a minha vida.",
      "Você é incrível, forte e gentil. Além de amar você, também a admiro muito. Admiro a mulher que você é. Você é maravilhosa, e espero viver minha vida ao seu lado.",
      "Pois eu te amo muito, meu amor!"
    ],
    photo: "assets/imagens/foto-capitulo-5.jpg",
  }
];

const intro = document.getElementById("intro");
const chapterScreen = document.getElementById("chapterScreen");
const ending = document.getElementById("ending");
const chapterNumber = document.getElementById("chapterNumber");
const chapterTitle = document.getElementById("chapterTitle");
const chapterText = document.getElementById("chapterText");
const chapterPhoto = document.getElementById("chapterPhoto");
const photoCaption = document.getElementById("photoCaption");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const backButton = document.getElementById("backButton");
const nextButton = document.getElementById("nextButton");
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

let currentChapter = 0;

function showScreen(screen) {
  intro.hidden = screen !== "intro";
  chapterScreen.hidden = screen !== "chapter";
  ending.hidden = screen !== "ending";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderChapter(index) {
  currentChapter = index;
  const chapter = chapters[index];

  chapterNumber.textContent = `CAPÍTULO ${index + 1}`;
  chapterTitle.textContent = chapter.title;
  photoCaption.textContent = chapter.caption;
  document.querySelector(".photo-frame").classList.toggle("chapter-one-photo", index === 0);

  if (chapter.photo.trim() !== "") {
    chapterPhoto.src = chapter.photo;
  } else {
    chapterPhoto.removeAttribute("src");
  }

  chapterText.replaceChildren();

  chapter.paragraphs.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    chapterText.appendChild(p);
  });

  progressBar.style.width = `${((index + 1) / chapters.length) * 100}%`;
  progressText.textContent = `${index + 1} / ${chapters.length}`;
  backButton.hidden = index === 0;

  if (index === chapters.length - 1) {
    nextButton.innerHTML = 'FINALIZAR <img src="assets/imagens/coracao-undertale.png" alt="" class="heart-image button-heart">';
  } else {
    nextButton.textContent = "PRÓXIMO ›";
  }

  showScreen("chapter");
}

document.getElementById("startButton").addEventListener("click", () => renderChapter(0));

backButton.addEventListener("click", () => {
  if (currentChapter > 0) renderChapter(currentChapter - 1);
  else showScreen("intro");
});

nextButton.addEventListener("click", () => {
  if (currentChapter < chapters.length - 1) {
    renderChapter(currentChapter + 1);
  } else {
    showScreen("ending");
  }
});

document.getElementById("restartButton").addEventListener("click", () => showScreen("intro"));

musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicButton.textContent = "♫ PAUSAR MÚSICA";
      musicButton.setAttribute("aria-pressed", "true");
    } catch {
      musicButton.textContent = "♫ ADICIONE A TRILHA";
    }
  } else {
    music.pause();
    musicButton.textContent = "♫ ATIVAR MÚSICA";
    musicButton.setAttribute("aria-pressed", "false");
  }
});