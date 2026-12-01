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
    "title": "Aventura encantada das irmãs",
    "collection": "magic",
    "image": "./desenho-16.webp?v=15",
    "mask": "./mascara-16.png?v=15"
  },
  {
    "id": 17,
    "title": "Dupla mágica nas nuvens",
    "collection": "magic",
    "image": "./desenho-17.webp?v=15",
    "mask": "./mascara-17.png?v=15"
  },
  {
    "id": 18,
    "title": "Exploração fantástica",
    "collection": "magic",
    "image": "./desenho-18.webp?v=15",
    "mask": "./mascara-18.png?v=15"
  },
  {
    "id": 7,
    "title": "Presentes de Natal",
    "collection": "christmas",
    "image": "./desenho-7.webp?v=12",
    "mask": "./mascara-7.png?v=12"
  },
  {
    "id": 8,
    "title": "Decorando a árvore",
    "collection": "christmas",
    "image": "./desenho-8.webp?v=12",
    "mask": "./mascara-8.png?v=12"
  },
  {
    "id": 9,
    "title": "História de Natal",
    "collection": "christmas",
    "image": "./desenho-9.webp?v=12",
    "mask": "./mascara-9.png?v=12"
  },
  {
    "id": 13,
    "title": "Natal com o Grinch",
    "collection": "christmas",
    "image": "./desenho-13.webp?v=13",
    "mask": "./mascara-13.png?v=13"
  },
  {
    "id": 14,
    "title": "Boneco de neve",
    "collection": "christmas",
    "image": "./desenho-14.webp?v=13",
    "mask": "./mascara-14.png?v=13"
  },
  {
    "id": 15,
    "title": "Rena no Natal nevado",
    "collection": "christmas",
    "image": "./desenho-15.webp?v=13",
    "mask": "./mascara-15.png?v=13"
  },
  {
    "id": 10,
    "title": "Dupla de super-heroínas",
    "collection": "heroes",
    "image": "./desenho-10.webp?v=12",
    "mask": "./mascara-10.png?v=12"
  },
  {
    "id": 11,
    "title": "Voando sobre a cidade",
    "collection": "heroes",
    "image": "./desenho-11.webp?v=12",
    "mask": "./mascara-11.png?v=12"
  },
  {
    "id": 12,
    "title": "Missão sob a lua",
    "collection": "heroes",
    "image": "./desenho-12.webp?v=12",
    "mask": "./mascara-12.png?v=12"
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
