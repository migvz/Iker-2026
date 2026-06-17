// Firebase configuration - Replace with your own Firebase config
export const config = {
    firebase: {
        apiKey: "YOUR_API_KEY",
        authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
        projectId: "YOUR_PROJECT_ID",
        storageBucket: "YOUR_PROJECT_ID.appspot.com",
        messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
        appId: "YOUR_APP_ID",
        measurementId: "YOUR_MEASUREMENT_ID"
    },
    
    event: {
        // Información básica del evento
        name: "Primera Comunión Iker & Ari",
        date: "25 de Julio, 2026",
        calendarDate: "20260725T180000Z", // Formato ISO para calendario (YYYYMMDDTHHMMSSZ)
        heroImage: "images/main.png", // URL de la imagen de portada
        
        // Textos de invitación
        //invitationText: "¡Los esperamos para celebrar juntos!",
        defaultGuestName: "¡Los esperamos para celebrar juntos!",
       // defaultPasses: 1,
        
        // Información familiar
        family: {
            parentsTitle: "Nuestros Padres",
            parent1: "Iliana Paredes Aguirre",
            parent2: "Adrián Milla González",
            godparentsTitle: "Nuestros Padrinos",
            godparent1: "Ariana Paredes Torres",
            godparent2: "Eldher Guillén Salamanca",
            godparent3: "David García Azotla",
        },
        
        // Itinerario del evento
        timeline: [
            {
                icon: "⛪",
                time: "12:00 PM",
                title: "Ceremonia Religiosa",
                description: ""
            },
            {
                icon: "🎉",
                time: "2:00 PM",
                title: "Fiesta",
                description: ""
            },
           
        ],
        
        // Ubicaciones del evento
        // Para obtener coordenadas: https://www.latlong.net/
        locations: [
            {
                name: "Parroquia de San Pedro Cholula",
                address: "Av. 5 de Mayo & Avenida 4 Poniente, Centro, 72760 San Pedro Cholula, Pue.",
                time: "12:00 PM",
                lat: "19.0635385",
                lng: "-98.3088079",
                placeId: "ChIJB_xrAifGz4URA-X7E-J-d4c",
                venueId:"171507903.1715013490.747854",
                image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAE7OwoAs2MGweXHpIUXLMxgBDNT8_q3rxKMtWsy-YWNx8Cqh0GT8JIpCQBC-O19NTQgeoYnknh-Ry1JGqfDlMcOGiuquWuVHIhlWT4aXnff5T7BQ7IDaPG4OpWcwLNRQKr66WU=w408-h306-k-no" 
            },
            {
                name: "Eventos el Balero",
                address: "Calle de los pinos #211 San andrés cholula, 72805 Puebla, Pue.",
                time: "2:00 PM",
                lat: "19.0618325",
                lng: "-98.292225",
                placeId: "ChIJyejToAXHz4URXjRE-UFNHeI",
                placeIdWaze:"ChIJyejToAXHz4URXjRE-UFNHeI",
                image: ""
            }
        ],
        
        // Sugerencias de hoteles
        hotels: [
            {
                name: "Hotel Suites Regente Cholula",
                address: "Av. 5 de Mayo 1618, Centro, 72810 San Andrés Cholula, Pue.",
                lat: "19.05890290",
                lng: "-98.29547870",
                placeId: "ChIJW7Tt5eXHz4URHlQj2BIBhrw",
                phone: "",
                website: "https://www.hotelregente.com.mx",
                image: ""
            },
            {
                name: "Hotel Posada Señorial",
                address: "Av. 5 de Mayo 1400, San Juan Aquiahuac, 72810 San Andrés Cholula, Pue.",
                lat: "19.05848950",
                lng: "-98.29648120",
                placeId: "ChIJnTrqxjHGz4URYfR7oNEIzAQ",
                phone: "",
                website: "https://www.hotelposadasenorial.com",
                image: ""
            },
            {
                name: "Hacienda Santa Teresa",
                address: "Prolongacion de la, C. 4 Nte. 204, Hacienda Santa Teresa, 72813 San Andrés Cholula, Pue.",
                lat: "19.06225600",
                lng: "-98.29230060",
                placeId: "ChIJn_PvMAjHz4URUPmhTMjqdfE",
                phone: "",
                website: "https://www.facebook.com/share/1Bwg2v7uDK/?mibextid=wwXIfr",
                image: ""
            },
            {
                name: "Fiesta Inn Express Puebla Explanada",
                address: "Anillo Perif. Ecológico, Santiago Momoxpan, Alvaro Obregón, 72774 San Francisco Ocotlán, Pue.",
                lat: "19.07253100",
                lng: "-98.27772030",
                placeId: "ChIJrWEgMerHz4URIir1PnQogTE",
                phone: "",
                website: "https://www.fiestamericanatravelty.com/fiesta-inn/hoteles/fiesta-inn-express-puebla-explanada",
                image: ""
            }
        ],
        
        // Código de vestimenta
        dressCode: {
            men: "",
            women: "",
            colors: ["#2C4A6E", "#8B9DAF", "#B0B8BD", "#D3D8DD", "#AAAAAA", "#F8F9FA"] // Paleta navy y grises
        },
        
        // Mesas de regalos
        gifts: {
            message: "",
            registries: [
                {
                    name: "",
                   // description: "Mesa de regalos Liverpool",
                    url: "https://mesaderegalos.liverpool.com.mx/milistaderegalos/52013685",
                    //logo: "https://assetspwa.liverpool.com.mx/static/images/icons/favicon.ico"
                    logo:"https://upload.wikimedia.org/wikipedia/commons/f/fb/Liverpool_logo_2023.png"
                },
                {
                    name: "",
                  //  description: "Lista de regalos Palacio de Hierro",
                    url: "https://www.elpalaciodehierro.com/listaregalos#/event/5000507",
                    logo: "https://upload.wikimedia.org/wikipedia/commons/f/f6/El_Palacio_de_Hierro_logo.svg"
                }
            ]
        },
        
        // Galería de fotos
        gallery: [
            // Agrega URLs de imágenes aquí
            // "https://ejemplo.com/foto1.jpg",
            // "https://ejemplo.com/foto2.jpg",
        ],
        
        // Footer
        footer: {
            message: "Gracias por celebrar con nosotros.",
            name: "Familia Milla Paredes"

        }
    }
};
