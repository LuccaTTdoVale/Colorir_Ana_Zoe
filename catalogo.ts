type Collection = 'magic' | 'christmas' | 'heroes';
interface Drawing { id: number; title: string; collection: Collection; image: string; mask: string; }
const DRAWINGS: readonly Drawing[] = [
  {
    "id": 1,
    "title": "Jardim encantado",
    "collection": "magic",
    "image": "./desenho-1.webp?v=9",
    "mask": "./mascara-1.png?v=9"
  },
  {
    "id": 2,
    "title": "Fadas do jardim mágico",
    "collection": "magic",
    "image": "./desenho-2.webp?v=9",
    "mask": "./mascara-2.png?v=9"
  },
  {
    "id": 3,
    "title": "Sereias e o tesouro submarino",
    "collection": "magic",
    "image": "./desenho-3.webp?v=9",
    "mask": "./mascara-3.png?v=9"
  },
  {
    "id": 4,
    "title": "Princesas do reino encantado",
    "collection": "magic",
    "image": "./desenho-4.webp?v=9",
    "mask": "./mascara-4.png?v=9"
  },
  {
    "id": 5,
    "title": "Anjinhas nas nuvens",
    "collection": "magic",
    "image": "./desenho-5.webp?v=9",
    "mask": "./mascara-5.png?v=9"
  },
  {
    "id": 6,
    "title": "Passeio a cavalo",
    "collection": "magic",
    "image": "./desenho-6.webp?v=9",
    "mask": "./mascara-6.png?v=9"
  },
  {
    "id": 16,
    "title": "Piquenique com amigos",
    "collection": "magic",
    "image": "./desenho-16.webp?v=15",
    "mask": "./mascara-16.png?v=16"
  },
  {
    "id": 17,
    "title": "Aventura na praia",
    "collection": "magic",
    "image": "./desenho-17.webp?v=15",
    "mask": "./mascara-17.png?v=16"
  },
  {
    "id": 18,
    "title": "Reino de gelo",
    "collection": "magic",
    "image": "./desenho-18.webp?v=15",
    "mask": "./mascara-18.png?v=16"
  },
  {
    "id": 7,
    "title": "Presentes de Natal",
    "collection": "christmas",
    "image": "./desenho-7.webp?v=12",
    "mask": "./mascara-7.png?v=16"
  },
  {
    "id": 8,
    "title": "Decorando a árvore",
    "collection": "christmas",
    "image": "./desenho-8.webp?v=12",
    "mask": "./mascara-8.png?v=16"
  },
  {
    "id": 9,
    "title": "História de Natal",
    "collection": "christmas",
    "image": "./desenho-9.webp?v=12",
    "mask": "./mascara-9.png?v=16"
  },
  {
    "id": 13,
    "title": "Natal com o Grinch",
    "collection": "christmas",
    "image": "./desenho-13.webp?v=13",
    "mask": "./mascara-13.png?v=16"
  },
  {
    "id": 14,
    "title": "Boneco de neve",
    "collection": "christmas",
    "image": "./desenho-14.webp?v=13",
    "mask": "./mascara-14.png?v=16"
  },
  {
    "id": 15,
    "title": "Rena no Natal nevado",
    "collection": "christmas",
    "image": "./desenho-15.webp?v=13",
    "mask": "./mascara-15.png?v=16"
  },
  {
    "id": 10,
    "title": "Dupla de super-heroínas",
    "collection": "heroes",
    "image": "./desenho-10.webp?v=12",
    "mask": "./mascara-10.png?v=16"
  },
  {
    "id": 11,
    "title": "Voando sobre a cidade",
    "collection": "heroes",
    "image": "./desenho-11.webp?v=12",
    "mask": "./mascara-11.png?v=16"
  },
  {
    "id": 12,
    "title": "Missão sob a lua",
    "collection": "heroes",
    "image": "./desenho-12.webp?v=12",
    "mask": "./mascara-12.png?v=16"
  },
  {
    "id": 19,
    "title": "Piquenique com o gatinho",
    "collection": "magic",
    "image": "./desenho-19.webp?v=17",
    "mask": "./mascara-19.png?v=17"
  },
  {
    "id": 20,
    "title": "Passeio na cidade dos doces",
    "collection": "magic",
    "image": "./desenho-20.webp?v=17",
    "mask": "./mascara-20.png?v=17"
  },
  {
    "id": 21,
    "title": "O amiguinho elétrico",
    "collection": "magic",
    "image": "./desenho-21.webp?v=17",
    "mask": "./mascara-21.png?v=17"
  },
  {
    "id": 22,
    "title": "Castelo de areia com o alienzinho",
    "collection": "magic",
    "image": "./desenho-22.webp?v=17",
    "mask": "./mascara-22.png?v=17"
  },
  {
    "id": 23,
    "title": "Brincando na vila nevada",
    "collection": "christmas",
    "image": "./desenho-23.webp?v=17",
    "mask": "./mascara-23.png?v=17"
  },
  {
    "id": 24,
    "title": "Biblioteca e o gato robô",
    "collection": "magic",
    "image": "./desenho-24.webp?v=17",
    "mask": "./mascara-24.png?v=17"
  },
  {
    "id": 25,
    "title": "Visita à princesa da carruagem",
    "collection": "magic",
    "image": "./desenho-25.webp?v=17",
    "mask": "./mascara-25.png?v=17"
  },
  {
    "id": 26,
    "title": "Heroínas e seus mascotes",
    "collection": "heroes",
    "image": "./desenho-26.webp?v=17",
    "mask": "./mascara-26.png?v=17"
  },
  {
    "id": 27,
    "title": "Aventura no quarto de brinquedos",
    "collection": "magic",
    "image": "./desenho-27.webp?v=17",
    "mask": "./mascara-27.png?v=17"
  },
  {
    "id": 28,
    "title": "Desfile do pônei mágico",
    "collection": "magic",
    "image": "./desenho-28.webp?v=23",
    "mask": "./mascara-28.png?v=23"
  },
  {
    "id": 29,
    "title": "Encontro com a Minnie",
    "collection": "magic",
    "image": "./desenho-29.webp?v=23",
    "mask": "./mascara-29.png?v=23"
  },
  {
    "id": 30,
    "title": "Sereias e o peixinho",
    "collection": "magic",
    "image": "./desenho-30.webp?v=23",
    "mask": "./mascara-30.png?v=23"
  },
  {
    "id": 31,
    "title": "Piquenique com Stitch",
    "collection": "magic",
    "image": "./desenho-31.webp?v=23",
    "mask": "./mascara-31.png?v=23"
  },
  {
    "id": 32,
    "title": "Diversão no escorregador",
    "collection": "magic",
    "image": "./desenho-32.webp?v=23",
    "mask": "./mascara-32.png?v=23"
  },
  {
    "id": 33,
    "title": "Escola de magia",
    "collection": "magic",
    "image": "./desenho-33.webp?v=23",
    "mask": "./mascara-33.png?v=23"
  },
  {
    "id": 34,
    "title": "Passeio de skate com Sonic",
    "collection": "magic",
    "image": "./desenho-34.webp?v=23",
    "mask": "./mascara-34.png?v=23"
  },
  {
    "id": 35,
    "title": "Aventura espacial com Buzz",
    "collection": "magic",
    "image": "./desenho-35.webp?v=23",
    "mask": "./mascara-35.png?v=23"
  },
  {
    "id": 36,
    "title": "Cozinhando com Mickey",
    "collection": "magic",
    "image": "./desenho-36.webp?v=23",
    "mask": "./mascara-36.png?v=23"
  },
  {
    "id": 37,
    "title": "Dia no parque de diversões",
    "collection": "magic",
    "image": "./desenho-37.webp?v=23",
    "mask": "./mascara-37.png?v=23"
  }
];
function renderGallery(root: HTMLElement, selectDrawing: (index: number) => void, filter: Collection | 'all'): void {
  root.replaceChildren();
  for (const collection of ['magic', 'christmas', 'heroes'] as const) {
    if (filter !== 'all' && filter !== collection) continue;
    const title = document.createElement('h3');
    title.className = 'gallery-section';
    title.textContent = collection === 'magic' ? 'Mundo encantado' : collection === 'christmas' ? 'Especial de Natal' : 'Super-heroínas';
    root.append(title);
    for (const drawing of DRAWINGS.filter(d => d.collection === collection)) {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'gallery-card';
      const img = new Image(); img.src = drawing.image; img.loading = 'lazy'; img.decoding = 'async'; img.alt = drawing.title; img.className = 'gallery-thumb';
      const name = document.createElement('span'); name.textContent = drawing.title;
      button.append(img, name); button.onclick = () => selectDrawing(DRAWINGS.findIndex(d => d.id === drawing.id));
      root.append(button);
    }
  }
}
