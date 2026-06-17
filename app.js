// Import Firebase configuration
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAnalytics } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { config } from './config.js';

// Initialize Firebase
const app = initializeApp(config.firebase);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// Load event configuration from environment
const eventConfig = config.event;

// Initialize page with event data
function initializePage() {
    // Hero section
    document.getElementById('eventName').textContent = eventConfig.nameEvent;
    document.getElementById('eventDate').textContent = eventConfig.date;
    
    // Set hero background if provided
    if (eventConfig.heroImage) {
        document.querySelector('.hero').style.backgroundImage = `url(${eventConfig.heroImage})`;
    }
    
    // Invitation section
    const urlParams = new URLSearchParams(window.location.search);
   // const guestId = urlParams.get('idInvitado');
    
   // if (guestId) {
        // In a real app, you would fetch guest data from Firebase
        document.getElementById('guestName').textContent = eventConfig.defaultGuestName ;
    //}
    
    document.getElementById('invitationText').textContent = eventConfig.invitationText;
   // document.getElementById('passesNumber').textContent = eventConfig.defaultPasses;
    //document.getElementById('passesText').textContent = `${eventConfig.defaultPasses} ${eventConfig.defaultPasses === 1 ? 'PASE' : 'PASES'}`;
    
    // Family section
    document.getElementById('parentsTitle').textContent = eventConfig.family.parentsTitle;
    document.getElementById('parent1').textContent = eventConfig.family.parent1;
    document.getElementById('parent2').textContent = eventConfig.family.parent2;
    document.getElementById('godparentsTitle').textContent = eventConfig.family.godparentsTitle;
    document.getElementById('godparent1').textContent = eventConfig.family.godparent1;
    document.getElementById('godparent2').textContent = eventConfig.family.godparent2;
    if (eventConfig.family.godparent3) {
        document.getElementById('godparent3').textContent = eventConfig.family.godparent3;
        document.getElementById('godparent3').style.display = 'block';
    } else {
        document.getElementById('godparent3').style.display = 'none';
    }
    
    // Timeline with locations
    loadTimeline();
    
    // Hotels
    loadHotels();
    
    // Dress code
    document.getElementById('dressCodeMen').textContent = eventConfig.dressCode.men;
    document.getElementById('dressCodeWomen').textContent = eventConfig.dressCode.women;
   // loadColorPalette();
    
    // Gifts
    document.getElementById('giftsMessage').textContent = eventConfig.gifts.message;
    loadGiftRegistries();
    
    // Gallery
    loadGallery();
    
    // Footer
    document.getElementById('footerMessage').textContent = eventConfig.footer.message;
    document.getElementById('footerName').textContent = eventConfig.footer.name;
}

// Load timeline events with locations
function loadTimeline() {
    const timelineGrid = document.getElementById('timelineGrid');
    timelineGrid.innerHTML = '';
    
    eventConfig.timeline.forEach((event, index) => {
        const location = eventConfig.locations[index];
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        
        let locationHTML = '';
        if (location) {
            const { mapsUrl, wazeUrl } = generateMapLinks(location.lat, location.lng, location.name, location.placeId, location.venueId);
            locationHTML = `
                <div class="timeline-venue">${location.name}</div>
                <p class="timeline-address">${location.address}</p>
                <div class="timeline-map-links">
                    <a href="${mapsUrl}" target="_blank" class="map-link maps-link" title="Abrir en Google Maps">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
                            <path fill="white" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                        </svg>
                        Maps
                    </a>
                    <a href="${wazeUrl}" target="_blank" class="map-link waze-link" title="Abrir en Waze">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
                            <path fill="white" d="M12.6 4.5c-3.9 0-6.9 2.9-6.9 6.6 0 .9.2 1.8.5 2.6.1.2.1.5 0 .7l-1.4 2.9c-.1.2 0 .5.2.6.1 0 .2.1.3.1h2.8c.2 0 .4-.1.5-.3.7-1.3 2-2.2 3.5-2.2s2.8.9 3.5 2.2c.1.2.3.3.5.3h2.8c.3 0 .5-.2.5-.5 0-.1 0-.2-.1-.3l-1.4-2.9c-.1-.2-.1-.5 0-.7.3-.8.5-1.7.5-2.6.1-3.6-2.9-6.5-6.8-6.5zm-1.8 5.4c-.6 0-1-.5-1-1s.5-1 1-1 1 .5 1 1-.4 1-1 1zm3.6 0c-.6 0-1-.5-1-1s.5-1 1-1 1 .5 1 1-.4 1-1 1z"/>
                        </svg>
                        Waze
                    </a>
                </div>
            `;
        }
        
        timelineItem.innerHTML = `
            <div class="timeline-icon">${event.icon}</div>
            <div class="timeline-content">
                <div class="timeline-title">${event.title}</div>
                <div class="timeline-time">${event.time}</div>
                ${locationHTML}
                ${event.description ? `<p class="timeline-description">${event.description}</p>` : ''}
            </div>
        `;
        timelineGrid.appendChild(timelineItem);
    });
}

// Generate Maps and Waze links
function generateMapLinks(lat, lng, name, placeId = null, venueId = null) {
    // Google Maps: usar Place ID si está disponible, sino usar coordenadas para navegación
    let mapsUrl;
    if (placeId) {
        // Usar Place ID para navegación directa en Google Maps
        mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(name)}&destination_place_id=${placeId}`;
    } else {
        // Usar coordenadas para navegación
        mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    }
    
    // Waze: formato optimizado para navegación directa
    let wazeUrl;
 if (venueId) {
        // Usar Venue ID específico de Waze
        wazeUrl = `https://ul.waze.com/ul?preview_venue_id=${venueId}`;
    }
    else if (placeId) {
        // Usar Place ID para Waze (si es compatible)
        wazeUrl = `https://ul.waze.com/ul?place=${placeId}&ll=${lat}%2C${lng}&desc=${encodeURIComponent(name)}`;
    } 
    else {
        // Usar solo coordenadas
        wazeUrl = `https://ul.waze.com/ul?ll=${lat}%2C${lng}`;
    }
    
    return { mapsUrl, wazeUrl };
}

// Load locations
// Load hotels
function loadHotels() {
    const hotelsGrid = document.getElementById('hotelsGrid');
    hotelsGrid.innerHTML = '';
    
    eventConfig.hotels.forEach(hotel => {
        const { mapsUrl, wazeUrl } = generateMapLinks(hotel.lat, hotel.lng, hotel.name, hotel.placeId, hotel.venueId);
        
        const hotelCard = document.createElement('div');
        hotelCard.className = 'hotel-card';
        hotelCard.innerHTML = `
            ${hotel.image ? `<img src="${hotel.image}" alt="${hotel.name}" class="hotel-image">` : ''}
            <div class="hotel-content">
                <h3 class="hotel-name">${hotel.name}</h3>
                <p class="hotel-address">${hotel.address}</p>
                ${hotel.phone ? `<p><strong>Tel:</strong> ${hotel.phone}</p>` : ''}
                ${hotel.website ? `<p><a href="${hotel.website}" target="_blank">Sitio web</a></p>` : ''}
                <div class="timeline-map-links">
                    <a href="${mapsUrl}" target="_blank" class="map-link maps-link" title="Abrir en Google Maps">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
                            <path fill="white" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                        </svg>
                        Maps
                    </a>
                    <a href="${wazeUrl}" target="_blank" class="map-link waze-link" title="Abrir en Waze">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
                            <path fill="white" d="M12.6 4.5c-3.9 0-6.9 2.9-6.9 6.6 0 .9.2 1.8.5 2.6.1.2.1.5 0 .7l-1.4 2.9c-.1.2 0 .5.2.6.1 0 .2.1.3.1h2.8c.2 0 .4-.1.5-.3.7-1.3 2-2.2 3.5-2.2s2.8.9 3.5 2.2c.1.2.3.3.5.3h2.8c.3 0 .5-.2.5-.5 0-.1 0-.2-.1-.3l-1.4-2.9c-.1-.2-.1-.5 0-.7.3-.8.5-1.7.5-2.6.1-3.6-2.9-6.5-6.8-6.5zm-1.8 5.4c-.6 0-1-.5-1-1s.5-1 1-1 1 .5 1 1-.4 1-1 1zm3.6 0c-.6 0-1-.5-1-1s.5-1 1-1 1 .5 1 1-.4 1-1 1z"/>
                        </svg>
                        Waze
                    </a>
                </div>
            </div>
        `;
        hotelsGrid.appendChild(hotelCard);
    });
}

// Load color palette
function loadColorPalette() {
    const colorPalette = document.getElementById('colorPalette');
    colorPalette.innerHTML = '';
    
    if (eventConfig.dressCode.colors && eventConfig.dressCode.colors.length > 0) {
        eventConfig.dressCode.colors.forEach(color => {
            const colorItem = document.createElement('div');
            colorItem.className = 'color-item';
            colorItem.style.backgroundColor = color;
            colorPalette.appendChild(colorItem);
        });
    }
}

// Load gift registries
function loadGiftRegistries() {
    const giftsGrid = document.getElementById('giftsGrid');
    giftsGrid.innerHTML = '';
    
    eventConfig.gifts.registries.forEach(gift => {
        const giftCard = document.createElement('div');
        giftCard.className = 'gift-card';
        giftCard.innerHTML = `
            ${gift.logo ? `<img src="${gift.logo}" alt="${gift.name}" class="gift-logo">` : ''}
            <h3 class="gift-name">${gift.name}</h3>
            ${gift.description ? `<p>${gift.description}</p>` : ''}
            <a href="${gift.url}" target="_blank" class="gift-link">Ir a la Mesa</a>
        `;
        giftsGrid.appendChild(giftCard);
    });
}

// Gallery functionality
let currentImageIndex = 0;

function loadGallery() {
    const gallerySlider = document.getElementById('gallerySlider');
    gallerySlider.innerHTML = '';
    
    if (eventConfig.gallery && eventConfig.gallery.length > 0) {
        eventConfig.gallery.forEach((image, index) => {
            const img = document.createElement('img');
            img.src = image;
            img.alt = `Foto ${index + 1}`;
            img.className = 'gallery-image';
            if (index === 0) img.classList.add('active');
            gallerySlider.appendChild(img);
        });
        
        updateGalleryCounter();
    } else {
        // Hide gallery section if no images
        document.getElementById('gallery').style.display = 'none';
    }
}

function updateGalleryCounter() {
    const total = eventConfig.gallery.length;
    document.getElementById('galleryCounter').textContent = `${currentImageIndex + 1} / ${total}`;
}

function showImage(index) {
    const images = document.querySelectorAll('.gallery-image');
    images.forEach(img => img.classList.remove('active'));
    
    if (index >= images.length) {
        currentImageIndex = 0;
    } else if (index < 0) {
        currentImageIndex = images.length - 1;
    } else {
        currentImageIndex = index;
    }
    
//    images[currentImageIndex].classList.add('active');
  //  updateGalleryCounter();
}

// Event listeners for gallery
document.getElementById('prevBtn').addEventListener('click', () => {
    showImage(currentImageIndex - 1);
});

document.getElementById('nextBtn').addEventListener('click', () => {
    showImage(currentImageIndex + 1);
});

// Auto-advance gallery
setInterval(() => {
    showImage(currentImageIndex + 1);
}, 5000);

// Modal functionality
const modal = document.getElementById('confirmModal');
const confirmBtn = document.getElementById('confirmBtn');
const closeBtn = document.querySelector('.close');
const confirmForm = document.getElementById('confirmForm');

confirmBtn.addEventListener('click', () => {
   // modal.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Form submission
confirmForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('confirmName').value,
        email: document.getElementById('confirmEmail').value,
        phone: document.getElementById('confirmPhone').value,
        attendance: document.querySelector('input[name="attendance"]:checked').value,
        guests: document.getElementById('confirmGuests').value || 0,
        message: document.getElementById('confirmMessage').value,
        timestamp: serverTimestamp(),
        guestId: new URLSearchParams(window.location.search).get('idInvitado') || 'unknown'
    };
    
    try {
        await addDoc(collection(db, 'confirmations'), formData);
        alert('¡Gracias por confirmar tu asistencia! Nos vemos pronto.');
        modal.style.display = 'none';
        confirmForm.reset();
    } catch (error) {
        console.error('Error:', error);
        alert('Hubo un error al enviar tu confirmación. Por favor intenta de nuevo.');
    }
});

// Add to calendar functionality
document.getElementById('addToCalendar').addEventListener('click', () => {
    const event = {
        title: eventConfig.name,
        start: eventConfig.calendarDate,
        location: eventConfig.locations[0]?.address || '',
        description: `Primera Comunión de Iker y Ari`
    };
    
    // Función helper para parsear fecha en formato YYYYMMDDTHHMMSSZ
    function parseCalendarDate(dateStr) {
        // Formato: 20260725T180000Z
        const year = dateStr.substring(0, 4);
        const month = dateStr.substring(4, 6);
        const day = dateStr.substring(6, 8);
        const hour = dateStr.substring(9, 11);
        const minute = dateStr.substring(11, 13);
        const second = dateStr.substring(13, 15);
        return new Date(Date.UTC(year, month - 1, day, hour, minute, second));
    }
    
    // Función para formatear fecha al formato de Google Calendar
    function formatForGoogleCalendar(date) {
        const year = date.getUTCFullYear();
        const month = String(date.getUTCMonth() + 1).padStart(2, '0');
        const day = String(date.getUTCDate()).padStart(2, '0');
        const hour = String(date.getUTCHours()).padStart(2, '0');
        const minute = String(date.getUTCMinutes()).padStart(2, '0');
        const second = String(date.getUTCSeconds()).padStart(2, '0');
        return `${year}${month}${day}T${hour}${minute}${second}Z`;
    }
    
    // Detectar si es Android (sabemos que usa Google Calendar)
    const isAndroid = /Android/i.test(navigator.userAgent);
    
    if (isAndroid) {
        // Para Android: crear enlace de Google Calendar
        const startDateObj = parseCalendarDate(eventConfig.calendarDate);
        const endDateObj = new Date(startDateObj.getTime() + 3 * 60 * 60 * 1000); // 3 horas después
        
        const startDate = formatForGoogleCalendar(startDateObj);
        const endDate = formatForGoogleCalendar(endDateObj);
        
        const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE` +
            `&text=${encodeURIComponent(event.title)}` +
            `&dates=${startDate}/${endDate}` +
            `&details=${encodeURIComponent(event.description)}` +
            `&location=${encodeURIComponent(event.location)}` +
            `&sf=true&output=xml`;
        
        window.open(googleCalUrl, '_blank');
    } else {
        // Para iOS y escritorio: descargar archivo ICS
        const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Invitación Digital//ES
BEGIN:VEVENT
UID:${Date.now()}@invitacion-digital.com
DTSTAMP:${formatDateForICS(new Date())}
DTSTART:${event.start}
SUMMARY:${event.title}
DESCRIPTION:${event.description}
LOCATION:${event.location}
END:VEVENT
END:VCALENDAR`;
        
        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'primera-comunion-iker-ari.ics';
        link.click();
    }
});

function formatDateForICS(date) {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Countdown Timer
function updateCountdown() {
    // Parse event date from config (format: "25 de Julio, 2026")
    // Using calendarDate which is in ISO format for accuracy
    const eventDate = new Date(eventConfig.calendarDate.replace(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z/, '$1-$2-$3T$4:$5:$6Z'));
    
    const now = new Date().getTime();
    const distance = eventDate - now;
    
    if (distance < 0) {
        // Event has passed
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        document.getElementById('seconds').textContent = '0';
        return;
    }
    
    // Calculate time units
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Update DOM
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Update countdown every second
setInterval(updateCountdown, 1000);
// Initialize countdown immediately
updateCountdown();

// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', initializePage);
