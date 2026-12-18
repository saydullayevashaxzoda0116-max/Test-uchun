const searchInput = document.getElementById('searchInput');
const typeFilter = document.getElementById('typeFilter');
const roomsFilter = document.getElementById('roomsFilter');
const minPrice = document.getElementById('minPrice');
const maxPrice = document.getElementById('maxPrice');
const list = document.getElementById('propertiesList');
const addForm = document.getElementById('addForm');
const submitBtn = addForm.querySelector('button');

let listings = [];   // yuklangan e'lonlar
let editId = null;   // tahrirlanayotgan e'lon raqami (yo'q bo'lsa null)

async function loadListings() {
  const params = new URLSearchParams();

  if (searchInput.value) params.append('search', searchInput.value);
  if (typeFilter.value) params.append('type', typeFilter.value);
  if (roomsFilter.value) params.append('rooms', roomsFilter.value);
  if (minPrice.value) params.append('minPrice', minPrice.value);
  if (maxPrice.value) params.append('maxPrice', maxPrice.value);
  
  const res = await fetch('/api/listings?' + params);
  listings = await res.json();

  if (listings.length === 0) {
    list.innerHTML = "<p>E'lon topilmadi</p>";
    return;
  }

  list.innerHTML = listings.map(l => `
    <div class="card">
      <h3>${l.title}</h3>
      <p>${l.city} | ${l.type} | ${l.rooms} xona</p>
      <p class="price">$${l.price.toLocaleString('ru-RU')}</p>
            <p> ${l.phone || "Telefon raqam  ko'rsatilmagan"}</p>
      <button onclick="editListing(${l.id})">Tahrirlash</button>
      <button onclick="deleteListing(${l.id})">O'chirish</button>
    </div>
  `).join('');
}

// O'chirish
async function deleteListing(id) {
  if (!confirm("E'lonni o'chirasizmi?")) return;

  await fetch('/api/listings/' + id, { method: 'DELETE' });
  loadListings();
}

// Tahrirlash: ma'lumotlarni formaga to'ldiradi
function editListing(id) {
  const l = listings.find(item => item.id === id);

  document.getElementById('title').value = l.title;
  document.getElementById('city').value = l.city;
  document.getElementById('type').value = l.type;
  document.getElementById('price').value = l.price;
  document.getElementById('rooms').value = l.rooms;
  document.getElementById('phone').value = l.phone;

  editId = id;
  submitBtn.textContent = 'Saqlash';
  window.scrollTo(0, 0);
}

// Forma yuborilganda: tahrirlash yoki yangi qo'shish
addForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const elon = {
    title: document.getElementById('title').value,
    city: document.getElementById('city').value,
    type: document.getElementById('type').value,
    price: document.getElementById('price').value,
    rooms: document.getElementById('rooms').value,
    phone: document.getElementById('phone').value,
  };

  if (editId) {
    // Tahrirlash (PUT)
    await fetch('/api/listings/' + editId, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(elon),
    });
    editId = null;
    submitBtn.textContent = "Qo'shish";
  } else {
    // Yangi qo'shish (POST)
    await fetch('/api/listings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(elon),
    });
  }

  addForm.reset();
  loadListings();
});

searchInput.addEventListener('input', loadListings);
typeFilter.addEventListener('change', loadListings);
roomsFilter.addEventListener('change', loadListings);
minPrice.addEventListener('input', loadListings);
maxPrice.addEventListener('input', loadListings);

loadListings();