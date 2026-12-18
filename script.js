const STORAGE_KEY = 'zoo-animals';

const DEFAULT_ANIMALS = [
  {
    id: '1',
    name: 'Белка',
    species: 'Кролик',
    enclosure: 'Вольер №1',
    description: 'Ласковый кролик, любит морковь',
    fed: false
  },
  {
    id: '2',
    name: 'Марта',
    species: 'Коза',
    enclosure: 'Вольер №2',
    description: 'Активная коза, любит траву',
    fed: false
  },
  {
    id: '3',
    name: 'Шон',
    species: 'Овца',
    enclosure: 'Вольер №3',
    description: 'Спокойная овца, любит яблоки',
    fed: false
  },
  {
    id: '4',
    name: 'Тимон',
    species: 'Енот',
    enclosure: 'Вольер №4',
    description: 'Хитрый енот, любит фрукты',
    fed: false
  },
  {
    id: '5',
    name: 'Плюша',
    species: 'Морская свинка',
    enclosure: 'Вольер №5',
    description: 'Маленькая и пушистая',
    fed: false
  },
  {
    id: '6',
    name: 'Кеша',
    species: 'Птица',
    enclosure: 'Вольер №6',
    description: 'Говорящий попугай',
    fed: false
  }
];

let animals = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_ANIMALS;

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(animals));
}

function getFilteredAnimals() {
  const query = document.getElementById('search').value.toLowerCase().trim();
  const species = document.getElementById('filter-species').value;
  const fed = document.getElementById('filter-fed').value;

  return animals.filter(a => {
    if (query && !a.name.toLowerCase().includes(query)) return false;
    if (species && a.species !== species) return false;
    if (fed === 'fed' && !a.fed) return false;
    if (fed === 'not-fed' && a.fed) return false;
    return true;
  });
}

function render() {
  const list = document.getElementById('animals-list');
  const filtered = getFilteredAnimals();

  if (filtered.length === 0) {
    list.innerHTML = '<p class="empty">Ничего не найдено</p>';
    return;
  }

  list.innerHTML = filtered.map(a => `
    <div class="card ${a.fed ? 'fed' : ''}">
      <span class="species-badge species-${a.species.toLowerCase().replace(' ', '-')}">${a.species}</span>
      <h3>${a.name}</h3>
      <p class="enclosure">${a.enclosure || 'Вольер не указан'}</p>
      <p class="description">${a.description || ''}</p>
      <div class="card-actions">
        <button class="btn-fed" onclick="toggleFed('${a.id}')">
          ${a.fed ? 'Вернуть в уход' : 'Покормлено'}
        </button>
        <button class="btn-delete" onclick="deleteAnimal('${a.id}')">Удалить</button>
      </div>
    </div>
  `).join('');
}

document.getElementById('animal-form').addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  if (!name) {
    alert('Введите кличку');
    return;
  }

  const newAnimal = {
    id: Date.now().toString(),
    name: name,
    species: document.getElementById('species').value,
    enclosure: document.getElementById('enclosure').value.trim(),
    description: document.getElementById('description').value.trim(),
    fed: false
  };

  animals.push(newAnimal);
  save();
  render();
  e.target.reset();
});

function toggleFed(id) {
  const animal = animals.find(a => a.id === id);
  if (!animal) return;
  animal.fed = !animal.fed;
  save();
  render();
}

function deleteAnimal(id) {
  if (!confirm('Удалить животное?')) return;
  animals = animals.filter(a => a.id !== id);
  save();
  render();
}

document.getElementById('search').addEventListener('input', render);
document.getElementById('filter-species').addEventListener('change', render);
document.getElementById('filter-fed').addEventListener('change', render);

render();
