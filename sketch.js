function setup() {

  noCanvas(); // Não vamos usar a tela de desenho

  createHeader();

  createCatalog();

  createFooter();

}

function createHeader() {

  const header = createElement('header');

  header.style('background-color', '#202020');

  header.style('color', 'white');

  header.style('padding', '15px');

  header.style('display', 'flex');

  header.style('justify-content', 'space-between');

  header.style('align-items', 'center');

  const title = createElement('h1', '🎥 Catálogo de Vídeos');

  title.parent(header);

  const input = createInput('');

  input.attribute('placeholder', 'Pesquisar vídeos...');

  input.style('padding', '8px');

  input.style('border-radius', '20px');

  input.style('border', 'none');

  input.style('width', '200px');

  input.parent(header);

}

function createCatalog() {

  const videos = [

    {

      thumb: 'https://img.youtube.com/vi/S5jSVxz9uDE/maxresdefault.jpg',

      titulo: 'RENATO CARIANI EXPLICA: COMO RECOMEÇAR?',

      canal: 'Renato Cariani',

      link: 'https://www.youtube.com/watch?v=S5jSVxz9uDE'  // vídeo do Cariani 3

    },

    {

      thumb: 'https://img.youtube.com/vi/uHd3Gv-Yzr4/maxresdefault.jpg',

      titulo: 'He lied for YEARS and now he’s paying dearly for it (T3ddy)',

      canal: 'T3ddy',

      link: 'https://www.youtube.com/watch?v=uHd3Gv-Yzr4'  // vídeo do T3ddy 4

    },

    {

      thumb: 'https://img.youtube.com/vi/-GXHLUEDyB0/maxresdefault.jpg',

      titulo: 'A Virgínia deixou uma mulher CEGA (Ismeiow)',

      canal: 'Ismeiow',

      link: 'https://www.youtube.com/watch?v=-GXHLUEDyB0'  // vídeo do Ismael 5

    }

  ];

  const container = createDiv();

  container.style('display', 'flex');

  container.style('flex-wrap', 'wrap');

  container.style('justify-content', 'center');

  container.style('gap', '25px');

  container.style('padding', '30px');

  videos.forEach(video => {

    const card = createDiv();

    card.style('background-color', 'white');

    card.style('border-radius', '10px');

    card.style('box-shadow', '0 2px 6px rgba(0,0,0,0.1)');

    card.style('width', '320px');

    card.style('text-align', 'center');

    card.style('overflow', 'hidden');

    card.style('transition', 'transform 0.2s');

    card.parent(container);

    const img = createImg(video.thumb, video.titulo);

    img.size(320, 180);

    img.parent(card);

    const titleEl = createElement('h2', video.titulo);

    titleEl.style('font-size', '18px');

    titleEl.style('margin', '10px 0');

    titleEl.parent(card);

    const canal = createP('Canal: ' + video.canal);

    canal.style('font-size', '14px');

    canal.style('color', '#555');

    canal.parent(card);

    const btn = createButton('Assistir');

    btn.mousePressed(() => window.open(video.link, '_blank'));

    btn.style('background-color', '#cc0000');

    btn.style('color', 'white');

    btn.style('border', 'none');

    btn.style('border-radius', '5px');

    btn.style('padding', '8px 16px');

    btn.style('margin-bottom', '15px');

    btn.style('cursor', 'pointer');

    btn.parent(card);

    card.mouseOver(() => card.style('transform', 'scale(1.05)'));

    card.mouseOut(() => card.style('transform', 'scale(1)'));

  });

}

function createFooter() {

  const footer = createElement(

    'footer',

    '📺 Projeto p5.js — Feito por [Seu Nome] — ' + new Date().getFullYear()

  );

  footer.style('background-color', '#202020');

  footer.style('color', 'white');

  footer.style('text-align', 'center');

  footer.style('padding', '15px');

  footer.style('margin-top', '30px');

}