// ============================================
// RESTA - ОСНОВНАЯ ЛОГИКА
// ============================================

// Загрузка сохранённых ресторанов
const savedRestaurants = localStorage.getItem('restaurantsData');
if (savedRestaurants) {
    const parsed = JSON.parse(savedRestaurants);
    for (const city in parsed) {
        if (restaurantsData[city]) {
            restaurantsData[city] = parsed[city];
        }
    }
}

// ДАННЫЕ РЕСТОРАНОВ ПО ГОРОДАМ
const restaurantsData = {
    minsk: [
        { id: 1, name: "La Scala Trattoria Ignazio", address: "ул. Немига, 36", rating: 4.6, image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/cd/ed/84/caption.jpg?w=900&h=500&s=1", hours: "12:00-00:00", cuisine: "Итальянская" },
        { id: 2, name: "Grand Café", address: "ул. Ленина, 2", rating: 4.5, image: "https://koko.by/storage/thumbs/place_images/4806/w1600_h1600_q90_aspect_ratio_1_water_816843182981684318298.jpg", hours: "Пн-Пт: 12:00-00:00,  Сб-Вс: 10:00-00:00", cuisine: "Европейская" },
        { id: 3, name: "Берёзка", address: "пр. Независимости, 40", rating: 4.2, image: "https://ms1.relax.by/imagesv1/5da23058500fe4a6857e31cd0906d449/resize/w=1200,h=800,q=80,watermark=true/place_gallery_photo/71/f4/5c/71f45cbabf62e43a3310ba4a94ba5699.jpg", hours: "Пн–Чт: 12:00–00:00, Пт: 12:00 – 02:00, Сб: 10:00 – 02:00, Вс: 10:00 – 00:00", cuisine: "Белорусская" },
        { id: 4, name: "Bergamo", address: "ул. Кульман, 37", rating: 4.8, image: "https://avatars.mds.yandex.net/get-altay/5490109/2a0000017d80cac4caa51ba53593059a1b3e/orig", hours: "12:00-00:00", cuisine: "Итальянская" }
    ],
    gomel: [
        { id: 101, name: "Сожский берег", address: "ул. Советская, 42", rating: 4.6, image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500", hours: "12:00-23:00", cuisine: "Европейская" },
        { id: 102, name: "Старый замок", address: "пр. Ленина, 8", rating: 4.5, image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500", hours: "11:00-00:00", cuisine: "Белорусская" }
    ],
    brest: [
        { id: 201, name: "Брестский дворик", address: "ул. Советская, 15", rating: 4.7, image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500", hours: "10:00-23:00", cuisine: "Белорусская" }
    ],
    vitebsk: [
        { id: 301, name: "Двинский берег", address: "ул. Ленина, 25", rating: 4.5, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=500", hours: "11:00-23:00", cuisine: "Европейская" }
    ],
    grodno: [
        { id: 401, name: "Королевский тракт", address: "ул. Замковая, 12", rating: 4.8, image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500", hours: "12:00-00:00", cuisine: "Европейская" }
    ],
    mogilev: [
        { id: 501, name: "Днепровский причал", address: "ул. Первомайская, 34", rating: 4.4, image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500", hours: "11:00-22:00", cuisine: "Европейская" }
    ]
};

// ПЕРЕМЕННЫЕ
let currentCity = localStorage.getItem('selectedCity') || 'minsk';
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let users = JSON.parse(localStorage.getItem('users')) || [];
let bookings = JSON.parse(localStorage.getItem('bookings')) || [];

// ============================================
// ФУНКЦИИ ДЛЯ РАБОТЫ С РЕСТОРАНАМИ
// ============================================

function renderRestaurants() {
    const grid = document.getElementById('restaurantsGrid');
    if (!grid) return;
    
    const restaurants = restaurantsData[currentCity] || [];
    
    if (restaurants.length === 0) {
        grid.innerHTML = '<div style="text-align: center; padding: 50px;">В этом городе пока нет ресторанов</div>';
        return;
    }
    
    grid.innerHTML = restaurants.map(rest => `
        <div class="restaurant-card" onclick="window.location.href='restaurant-detail.html?id=${rest.id}'">
            <div class="card-image" style="background-image: url('${rest.image}');">
                <span class="rating-badge"><i class="fas fa-star"></i> ${rest.rating}</span>
            </div>
            <div class="card-content">
                <div class="restaurant-name">${rest.name}</div>
                <div class="stars">${'★'.repeat(Math.floor(rest.rating))}${rest.rating % 1 ? '½' : ''}</div>
                <div class="info-row"><i class="fas fa-map-marker-alt"></i> ${rest.address}</div>
                <div class="info-row"><i class="far fa-clock"></i> ${rest.hours}</div>
                <div class="info-row"><i class="fas fa-utensils"></i> ${rest.cuisine}</div>
                <button class="btn-book" onclick="event.stopPropagation(); openBookingModal(${rest.id}, '${rest.name}')">
                    <i class="fas fa-calendar-check"></i> Забронировать
                </button>
            </div>
        </div>
    `).join('');
}

function showRestaurantDetail(restaurantId) {
    const restaurants = restaurantsData[currentCity] || [];
    const restaurant = restaurants.find(r => r.id === restaurantId);
    if (restaurant) {
        alert(`${restaurant.name}\n${restaurant.address}\n${restaurant.hours}\nКухня: ${restaurant.cuisine}\nРейтинг: ${restaurant.rating}`);
    }
}

// ============================================
// ВЫБОР ГОРОДА
// ============================================

function changeCity() {
    const select = document.getElementById('citySelect');
    if (select) {
        currentCity = select.value;
        localStorage.setItem('selectedCity', currentCity);
        
        const cityNames = { minsk: "Минска", gomel: "Гомеля", brest: "Бреста", vitebsk: "Витебска", grodno: "Гродно", mogilev: "Могилёва" };
        const cityNameSpan = document.getElementById('currentCityName');
        if (cityNameSpan) cityNameSpan.textContent = cityNames[currentCity];
        
        renderRestaurants();
    }
}

// ============================================
// БРОНИРОВАНИЕ
// ============================================

function openBookingModal(restaurantId, restaurantName) {
    if (!currentUser) {
        alert('Войдите в аккаунт для бронирования');
        window.location.href = 'login.html';
        return;
    }
    
    const date = prompt('Введите дату (ГГГГ-ММ-ДД):', new Date().toISOString().split('T')[0]);
    if (!date) return;
    
    const time = prompt('Введите время (например, 19:00):', '19:00');
    if (!time) return;
    
    const guests = prompt('Количество гостей:', '2');
    if (!guests) return;
    
    const newBooking = {
        id: Date.now(),
        userId: currentUser.id,
        restaurantId: restaurantId,
        restaurantName: restaurantName,
        city: currentCity,
        date: date,
        time: time,
        guests: guests,
        createdAt: new Date().toISOString()
    };
    
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    alert(`Столик в ${restaurantName} забронирован на ${date} в ${time}!`);
}

// ============================================
// АВТОРИЗАЦИЯ
// ============================================

function saveUsers() { localStorage.setItem('users', JSON.stringify(users)); }
function saveCurrentUser() { localStorage.setItem('currentUser', JSON.stringify(currentUser)); }

function updateUIForAuth() {
    const profileLink = document.querySelector('nav a[href="profile.html"]');
    const loginLink = document.querySelector('nav a[href="login.html"]');
    
    if (currentUser) {
        if (profileLink) profileLink.textContent = currentUser.name;
        if (loginLink) loginLink.textContent = 'Выйти';
    } else {
        if (profileLink) profileLink.textContent = 'Профиль';
        if (loginLink) loginLink.textContent = 'Войти';
    }
}

// Регистрация
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const confirm = document.getElementById('regConfirmPassword').value;
        
        if (password !== confirm) {
            document.getElementById('registerError').textContent = 'Пароли не совпадают';
            return;
        }
        if (password.length < 6) {
            document.getElementById('registerError').textContent = 'Пароль должен быть не менее 6 символов';
            return;
        }
        if (users.find(u => u.email === email)) {
            document.getElementById('registerError').textContent = 'Email уже зарегистрирован';
            return;
        }
        
        const newUser = { id: Date.now(), name, email, password, createdAt: new Date().toISOString() };
        users.push(newUser);
        saveUsers();
        
        currentUser = { id: newUser.id, name, email };
        saveCurrentUser();
        
        alert('Регистрация успешна!');
        window.location.href = 'index.html';
    });
}

// Вход
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            currentUser = { id: user.id, name: user.name, email };
            saveCurrentUser();
            alert('Добро пожаловать!');
            window.location.href = 'index.html';
        } else {
            document.getElementById('loginError').textContent = 'Неверный email или пароль';
        }
    });
}

// Выход
const loginNavLink = document.querySelector('nav a[href="login.html"]');
if (loginNavLink && loginNavLink.textContent === 'Выйти') {
    loginNavLink.addEventListener('click', (e) => {
        e.preventDefault();
        currentUser = null;
        saveCurrentUser();
        window.location.href = 'index.html';
    });
}

// ============================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const citySelect = document.getElementById('citySelect');
    if (citySelect) {
        citySelect.value = currentCity;
        citySelect.addEventListener('change', changeCity);
    }
    
    renderRestaurants();
    updateUIForAuth();
    
    const cityNames = { minsk: "Минска", gomel: "Гомеля", brest: "Бреста", vitebsk: "Витебска", grodno: "Гродно", mogilev: "Могилёва" };
    const cityNameSpan = document.getElementById('currentCityName');
    if (cityNameSpan) cityNameSpan.textContent = cityNames[currentCity];
});

// ============================================
// ЛИЧНЫЙ КАБИНЕТ (profile.html)
// ============================================

function renderProfile() {
    const profileContent = document.getElementById('profileContent');
    if (!profileContent) return;
    
    if (!currentUser) {
        profileContent.innerHTML = `
            <div style="text-align: center; padding: 60px;">
                <i class="fas fa-user-lock" style="font-size: 64px; color: var(--color-gold-dark);"></i>
                <h2 style="margin-top: 20px;">Требуется авторизация</h2>
                <p style="margin: 20px 0;">Войдите в аккаунт, чтобы увидеть личный кабинет</p>
                <a href="login.html" class="btn-primary" style="display: inline-block; text-decoration: none;">Войти</a>
            </div>
        `;
        return;
    }
    
    const userBookings = bookings.filter(b => b.userId === currentUser.id);
    const uniqueRestaurants = [...new Set(userBookings.map(b => b.restaurantId))];
    
    profileContent.innerHTML = `
        <div class="profile-header">
            <div class="profile-avatar">${currentUser.name.charAt(0).toUpperCase()}</div>
            <div class="profile-info">
                <h2>${currentUser.name}</h2>
                <p><i class="fas fa-envelope"></i> ${currentUser.email}</p>
                <p><i class="fas fa-calendar-alt"></i> На платформе с ${new Date().getFullYear()}</p>
            </div>
        </div>
        
        <div class="profile-stats">
            <div class="stat-card">
                <div class="stat-number">${userBookings.length}</div>
                <p><i class="fas fa-calendar-check"></i> Всего броней</p>
            </div>
            <div class="stat-card">
                <div class="stat-number">${uniqueRestaurants.length}</div>
                <p><i class="fas fa-utensils"></i> Посещено ресторанов</p>
            </div>
        </div>
        
        <div class="profile-settings">
            <h3><i class="fas fa-edit"></i> Редактировать профиль</h3>
            <form id="profileSettingsForm" class="settings-form">
                <input type="text" id="editName" value="${currentUser.name}" placeholder="Имя">
                <input type="email" id="editEmail" value="${currentUser.email}" placeholder="Email">
                <button type="submit" class="btn-primary">Сохранить изменения</button>
            </form>
            
            <div class="danger-zone">
                <h3 style="color: #ff6b6b;"><i class="fas fa-exclamation-triangle"></i> Опасная зона</h3>
                <button id="deleteAccountBtn" class="btn-danger"><i class="fas fa-trash-alt"></i> Удалить аккаунт</button>
            </div>
        </div>
    `;
    
    // Редактирование профиля
    const profileForm = document.getElementById('profileSettingsForm');
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newName = document.getElementById('editName').value;
            const newEmail = document.getElementById('editEmail').value;
            
            if (newName && newEmail) {
                const userIndex = users.findIndex(u => u.id === currentUser.id);
                if (userIndex !== -1) {
                    users[userIndex].name = newName;
                    users[userIndex].email = newEmail;
                    saveUsers();
                    
                    currentUser.name = newName;
                    currentUser.email = newEmail;
                    saveCurrentUser();
                    
                    alert('Профиль обновлен!');
                    renderProfile();
                    updateUIForAuth();
                }
            }
        });
    }
    
    // Удаление аккаунта
    const deleteBtn = document.getElementById('deleteAccountBtn');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', () => {
            if (confirm('Вы уверены, что хотите удалить аккаунт? Все бронирования будут потеряны.')) {
                bookings = bookings.filter(b => b.userId !== currentUser.id);
                localStorage.setItem('bookings', JSON.stringify(bookings));
                
                users = users.filter(u => u.id !== currentUser.id);
                saveUsers();
                
                currentUser = null;
                saveCurrentUser();
                
                alert('Аккаунт удален');
                window.location.href = 'index.html';
            }
        });
    }
}

// ============================================
// МОИ БРОНИРОВАНИЯ (bookings.html)
// ============================================

function renderMyBookings() {
    const container = document.getElementById('bookingsList');
    if (!container) return;
    
    if (!currentUser) {
        container.innerHTML = `
            <div class="empty-bookings">
                <i class="fas fa-user-lock"></i>
                <h3>Требуется авторизация</h3>
                <p>Войдите в аккаунт, чтобы увидеть свои бронирования</p>
                <a href="login.html" class="btn-primary" style="display: inline-block; margin-top: 20px; text-decoration: none;">Войти</a>
            </div>
        `;
        return;
    }
    
    const userBookings = bookings.filter(b => b.userId === currentUser.id);
    
    if (userBookings.length === 0) {
        container.innerHTML = `
            <div class="empty-bookings">
                <i class="fas fa-calendar-times"></i>
                <h3>У вас пока нет бронирований</h3>
                <p>Перейдите на главную страницу и забронируйте столик в любимом ресторане</p>
                <a href="index.html" class="btn-primary" style="display: inline-block; margin-top: 20px; text-decoration: none;">Забронировать</a>
            </div>
        `;
        return;
    }
    
    // Сортируем по дате (новые сверху)
    userBookings.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    container.innerHTML = userBookings.map(booking => {
        const cityNames = { minsk: "Минск", gomel: "Гомель", brest: "Брест", vitebsk: "Витебск", grodno: "Гродно", mogilev: "Могилёв" };
        const isPast = new Date(booking.date) < new Date();
        
        return `
            <div class="booking-item" data-id="${booking.id}">
                <div class="booking-info">
                    <h3><i class="fas fa-utensils"></i> ${booking.restaurantName}</h3>
                    <p><i class="fas fa-city"></i> ${cityNames[booking.city] || booking.city}</p>
                    <p><i class="fas fa-calendar-day"></i> ${booking.date} | <i class="fas fa-clock"></i> ${booking.time}</p>
                    <p><i class="fas fa-users"></i> ${booking.guests} гостя(ей)</p>
                    <span class="booking-status">${isPast ? 'Прошедшее' : 'Активно'}</span>
                </div>
                ${!isPast ? `<button class="btn-cancel" onclick="cancelBooking(${booking.id})"><i class="fas fa-times"></i> Отменить</button>` : ''}
            </div>
        `;
    }).join('');
}

function cancelBooking(bookingId) {
    if (confirm('Отменить бронирование?')) {
        bookings = bookings.filter(b => b.id !== bookingId);
        localStorage.setItem('bookings', JSON.stringify(bookings));
        renderMyBookings();
        alert('Бронирование отменено');
    }
}

// ============================================
// ОБНОВЛЕННАЯ ИНИЦИАЛИЗАЦИЯ
// ============================================

// Сохраняем старую инициализацию и добавляем новые вызовы
const oldDOMContentLoaded = document.addEventListener('DOMContentLoaded', () => {});
document.removeEventListener('DOMContentLoaded', oldDOMContentLoaded);

document.addEventListener('DOMContentLoaded', () => {
    // Выбор города
    const citySelect = document.getElementById('citySelect');
    if (citySelect) {
        citySelect.value = currentCity;
        citySelect.addEventListener('change', changeCity);
    }
    
    // Рендер ресторанов (только на страницах с сеткой)
    if (document.getElementById('restaurantsGrid')) {
        renderRestaurants();
    }
    
    // Личный кабинет
    if (document.getElementById('profileContent')) {
        renderProfile();
    }
    
    // Мои бронирования
    if (document.getElementById('bookingsList')) {
        renderMyBookings();
    }
    
    // Обновление UI для авторизации
    updateUIForAuth();
    
    // Название города на главной
    const cityNames = { minsk: "Минска", gomel: "Гомеля", brest: "Бреста", vitebsk: "Витебска", grodno: "Гродно", mogilev: "Могилёва" };
    const cityNameSpan = document.getElementById('currentCityName');
    if (cityNameSpan) cityNameSpan.textContent = cityNames[currentCity];
});

// ============================================
// ДЕТАЛЬНАЯ СТРАНИЦА РЕСТОРАНА
// ============================================

// Данные с отзывами для ресторанов
const reviewsData = {
    // Минск
    1: [
        { author: "Анна", rating: 5, text: "Отличное место! Паста просто божественная, обслуживание на высоте. Обязательно вернусь!", date: "2025-03-15" },
        { author: "Дмитрий", rating: 4, text: "Хороший ресторан, вкусная пицца. Немного долго готовили, но в целом отлично.", date: "2025-03-10" },
        { author: "Елена", rating: 5, text: "Лучшая итальянская кухня в городе! Атмосфера очень уютная.", date: "2025-03-05" }
    ],
    2: [
        { author: "Сергей", rating: 5, text: "Шикарное место для делового обеда. Быстро, вкусно, презентабельно.", date: "2025-03-12" },
        { author: "Мария", rating: 4, text: "Очень красиво, вкусные десерты. Цены немного высокие.", date: "2025-03-08" }
    ],
    3: [
        { author: "Ольга", rating: 5, text: "Домашняя кухня, как у бабушки! Очень уютно и недорого.", date: "2025-03-14" },
        { author: "Иван", rating: 4, text: "Хорошие драники и борщ. По-настоящему белорусская атмосфера.", date: "2025-03-07" }
    ],
    4: [
        { author: "Павел", rating: 5, text: "Шедевральная кухня! Шеф-повар — гений. Каждое блюдо как произведение искусства.", date: "2025-03-13" },
        { author: "Алина", rating: 5, text: "Лучший ресторан Минска. Обслуживание премиум-класса.", date: "2025-03-09" }
    ],
    // Гомель
    101: [
        { author: "Алексей", rating: 5, text: "Красивый вид на реку. Очень романтичное место.", date: "2025-03-10" },
        { author: "Наталья", rating: 4, text: "Вкусно, уютно, но цены выше среднего.", date: "2025-03-05" }
    ],
    102: [
        { author: "Екатерина", rating: 5, text: "Интерьер как в средневековье! Очень атмосферно.", date: "2025-03-08" }
    ],
    // Брест
    201: [
        { author: "Николай", rating: 5, text: "Близко к крепости, очень удобно для туристов. Вкусно и сытно.", date: "2025-03-12" }
    ],
    // Витебск
    301: [
        { author: "Маргарита", rating: 4, text: "Уютное место с видом на Двину. Рыбные блюда отличные.", date: "2025-03-09" }
    ],
    // Гродно
    401: [
        { author: "Татьяна", rating: 5, text: "Исторический центр, очень красиво. Кухня превосходная.", date: "2025-03-11" }
    ],
    // Могилёв
    501: [
        { author: "Владимир", rating: 4, text: "Вид на Днепр, приятная атмосфера. Рекомендую.", date: "2025-03-07" }
    ]
};

function getRestaurantById(restaurantId) {
    for (const city in restaurantsData) {
        const restaurant = restaurantsData[city].find(r => r.id === restaurantId);
        if (restaurant) {
            return { ...restaurant, city: city };
        }
    }
    return null;
}

function getRestaurantReviews(restaurantId) {
    return reviewsData[restaurantId] || [
        { author: "Гость", rating: 5, text: "Отличное место! Рекомендую.", date: new Date().toISOString().split('T')[0] }
    ];
}

function addReview(restaurantId, author, rating, text) {
    if (!reviewsData[restaurantId]) {
        reviewsData[restaurantId] = [];
    }
    reviewsData[restaurantId].unshift({
        author: author,
        rating: rating,
        text: text,
        date: new Date().toISOString().split('T')[0]
    });
    renderRestaurantDetail(restaurantId);
}

function renderRestaurantDetail(restaurantId) {
    const container = document.getElementById('restaurantDetailContent');
    if (!container) return;
    
    const restaurant = getRestaurantById(parseInt(restaurantId));
    if (!restaurant) {
        container.innerHTML = '<div style="text-align: center; padding: 50px;">Ресторан не найден</div>';
        return;
    }
    
    const reviews = getRestaurantReviews(restaurant.id);
    const cityNames = { minsk: "Минск", gomel: "Гомель", brest: "Брест", vitebsk: "Витебск", grodno: "Гродно", mogilev: "Могилёв" };
    
    // Генерируем HTML для отзывов
    let reviewsHtml = '';
    reviews.forEach(review => {
        reviewsHtml += `
            <div class="review-card">
                <div class="review-header">
                    <span class="review-author"><i class="fas fa-user"></i> ${review.author}</span>
                    <span class="review-stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</span>
                    <span style="font-size: 12px; color: #888;">${review.date}</span>
                </div>
                <div class="review-text">"${review.text}"</div>
            </div>
        `;
    });
    
    container.innerHTML = `
        <div class="restaurant-hero" style="background-image: url('${restaurant.image}');">
            <div class="hero-overlay">
                <h1>${restaurant.name}</h1>
                <div class="stars">${'★'.repeat(Math.floor(restaurant.rating))} ${restaurant.rating}</div>
            </div>
        </div>
        
        <div class="info-grid">
            <div class="info-card">
                <i class="fas fa-map-marker-alt"></i>
                <h3>Адрес</h3>
                <p>${restaurant.address}</p>
                <p style="font-size: 12px; margin-top: 5px;">${cityNames[restaurant.city]}</p>
            </div>
            <div class="info-card">
                <i class="far fa-clock"></i>
                <h3>Часы работы</h3>
                <p>${restaurant.hours}</p>
            </div>
            <div class="info-card">
                <i class="fas fa-utensils"></i>
                <h3>Кухня</h3>
                <p>${restaurant.cuisine}</p>
            </div>
            <div class="info-card">
                <i class="fas fa-phone-alt"></i>
                <h3>Контакты</h3>
                <p>+375 (29) 123-45-67</p>
                <a href="#">${restaurant.name.toLowerCase().replace(/ /g, '')}@resta.by</a>
            </div>
        </div>
        
        <div class="detail-section">
            <h2><i class="fas fa-info-circle"></i> О ресторане</h2>
            <p style="line-height: 1.6;">Ресторан «${restaurant.name}» — это место, где сочетаются изысканная кухня, уютная атмосфера и безупречный сервис. Мы используем только свежие продукты от проверенных поставщиков. Наша команда шеф-поваров постоянно совершенствует меню, чтобы радовать вас новыми вкусами.</p>
        </div>
        
        <div class="detail-section">
            <h2><i class="fas fa-star"></i> Отзывы посетителей (${reviews.length})</h2>
            <div class="reviews-list">
                ${reviewsHtml}
            </div>
            
            <div class="add-review">
                <h3 style="color: var(--color-gold-light); margin-bottom: 15px;">Оставить отзыв</h3>
                <form id="addReviewForm">
                    <div class="rating-input">
                        <span style="margin-right: 10px;">Ваша оценка:</span>
                        <div class="star-rating" id="starRating">
                            <i class="far fa-star" data-rating="1"></i>
                            <i class="far fa-star" data-rating="2"></i>
                            <i class="far fa-star" data-rating="3"></i>
                            <i class="far fa-star" data-rating="4"></i>
                            <i class="far fa-star" data-rating="5"></i>
                        </div>
                    </div>
                    <input type="text" id="reviewAuthor" placeholder="Ваше имя" style="width: 100%; padding: 12px; margin-bottom: 10px; background: rgba(255,255,255,0.1); border: 1px solid var(--color-secondary); border-radius: 20px; color: white;">
                    <textarea id="reviewText" rows="3" placeholder="Ваш отзыв..." style="width: 100%; padding: 12px; margin-bottom: 10px; background: rgba(255,255,255,0.1); border: 1px solid var(--color-secondary); border-radius: 20px; color: white;"></textarea>
                    <input type="hidden" id="selectedRating" value="5">
                    <button type="submit" class="btn-primary">Отправить отзыв</button>
                </form>
            </div>
        </div>
        
        <div class="booking-section">
            <button class="btn-book btn-large" onclick="openBookingModal(${restaurant.id}, '${restaurant.name}')">
                <i class="fas fa-calendar-check"></i> Забронировать столик
            </button>
        </div>
    `;
    
    // Настройка звездного рейтинга
    const stars = document.querySelectorAll('#starRating i');
    const selectedRating = document.getElementById('selectedRating');
    
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.rating);
            selectedRating.value = rating;
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.className = 'fas fa-star';
                } else {
                    s.className = 'far fa-star';
                }
            });
        });
    });
    
    // Обработка отправки отзыва
    const reviewForm = document.getElementById('addReviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (!currentUser) {
                alert('Войдите в аккаунт, чтобы оставить отзыв');
                window.location.href = 'login.html';
                return;
            }
            
            const author = document.getElementById('reviewAuthor').value.trim();
            const text = document.getElementById('reviewText').value.trim();
            const rating = parseInt(selectedRating.value);
            
            if (!author || !text) {
                alert('Заполните имя и текст отзыва');
                return;
            }
            
            addReview(restaurant.id, author, rating, text);
            document.getElementById('reviewAuthor').value = '';
            document.getElementById('reviewText').value = '';
            alert('Спасибо за ваш отзыв!');
        });
    }
}

// Получаем ID ресторана из URL (через параметр)
function getRestaurantIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// Загружаем детали при открытии страницы
if (document.getElementById('restaurantDetailContent')) {
    const restaurantId = getRestaurantIdFromUrl();
    if (restaurantId) {
        renderRestaurantDetail(restaurantId);
    } else {
        document.getElementById('restaurantDetailContent').innerHTML = '<div style="text-align: center; padding: 50px;">Ресторан не выбран</div>';
    }
}

const ADMIN_FILE = 'cms-resta-control.html';  // ← ИЗМЕНИТЕ НА ВАШЕ ИМЯ ФАЙЛА

// СПОСОБ 1: 5 кликов по логотипу
let clickCount = 0;
let clickTimer = null;

const logo = document.querySelector('.logo');
if (logo) {
    logo.addEventListener('click', function(event) {
        event.preventDefault();
        clickCount++;
        console.log('Клик по логотипу:', clickCount);
        
        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => { clickCount = 0; }, 2000);
        
        if (clickCount === 5) {
            console.log('Переход в админку...');
            clickCount = 0;
            window.location.href = ADMIN_FILE;
        }
    });
    console.log('✅ Логотип найден! Нажмите 5 раз на RestA');
}

// СПОСОБ 2: Ctrl + Alt + A
document.addEventListener('keydown', function(event) {
    if (event.ctrlKey && event.altKey) {
        const key = event.key.toLowerCase();
        if (key === 'a' || key === 'ф') {
            console.log('✅ Комбинация сработала!');
            event.preventDefault();
            window.location.href = ADMIN_FILE;
        }
    }
});