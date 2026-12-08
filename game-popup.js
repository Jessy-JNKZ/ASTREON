// game-popup.js - Handles all popup functionality for heroes, maps and equipment

document.addEventListener('DOMContentLoaded', function() {
    // Hero popups
    const heroCards = document.querySelectorAll('.hero-card');
    heroCards.forEach(card => {
        card.addEventListener('click', function() {
            const heroName = this.getAttribute('data-hero');
            showHeroPopup(heroName);
        });
    });

    // Map popups
    const mapCards = document.querySelectorAll('.map-card');
    mapCards.forEach(card => {
        card.addEventListener('click', function() {
            const mapName = this.getAttribute('data-map');
            showMapPopup(mapName);
        });
    });

    // Equipment popups
    const equipmentCards = document.querySelectorAll('.equipment-card');
    equipmentCards.forEach(card => {
        card.addEventListener('click', function() {
            const equipName = this.getAttribute('data-equipment');
            showEquipmentPopup(equipName);
        });
    });
});

function showHeroPopup(heroName) {
    // This would be replaced with actual data from app.js
    const heroData = getHeroData(heroName);
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>${heroData.name}</h2>
            <img src="${heroData.image}" alt="${heroData.name}" style="width:100%; max-width:300px; margin:1rem 0;">
            <p>${heroData.description}</p>
            <p><strong>Skills:</strong></p>
            <ul>
                ${heroData.skills.map(skill => `<li>${skill}</li>`).join('')}
            </ul>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
    
    // Close functionality
    const closeBtn = modal.querySelector('.close');
    closeBtn.addEventListener('click', function() {
        modal.remove();
    });
}

function showMapPopup(mapName) {
    const mapData = getMapData(mapName);
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>${mapData.name}</h2>
            <img src="${mapData.image}" alt="${mapData.name}" style="width:100%; max-width:300px; margin:1rem 0;">
            <p>${mapData.description}</p>
            <p><strong>Enemies:</strong></p>
            <ul>
                ${mapData.enemies.map(enemy => `<li>${enemy}</li>`).join('')}
            </ul>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
    
    // Close functionality
    const closeBtn = modal.querySelector('.close');
    closeBtn.addEventListener('click', function() {
        modal.remove();
    });
}

function showEquipmentPopup(equipName) {
    const equipData = getEquipmentData(equipName);
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>${equipData.name}</h2>
            <img src="${equipData.image}" alt="${equipData.name}" style="width:100%; max-width:300px; margin:1rem 0;">
            <p>${equipData.description}</p>
            <p><strong>Stats:</strong></p>
            <ul>
                ${equipData.stats.map(stat => `<li>${stat}</li>`).join('')}
            </ul>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
    
    // Close functionality
    const closeBtn = modal.querySelector('.close');
    closeBtn.addEventListener('click', function() {
        modal.remove();
    });
}

// Mock data - in real implementation, this would come from app.js
function getHeroData(heroName) {
    const heroes = {
        "guardian-of-amber": {
            name: "Gardienne d'Ambré",
            image: "game/img/guardian-of-amber.png",
            description: "La protectrice du royaume, maîtresse de la lumière et de l'ombre. Elle est capable de manipuler les forces élémentales pour protéger les royaumes.",
            skills: [
                "Lumière d'Ambré",
                "Protection Magique",
                "Vague de Lumière",
                "Éclat du Soleil"
            ]
        },
        "shadow-walker": {
            name: "Marcheur de l'Ombre",
            image: "game/img/shadow-walker.png",
            description: "Maître des ombres, capable de se fondre dans l'obscurité et de manipuler les ténèbres pour attaquer ses ennemis.",
            skills: [
                "Fusion avec l'Ombre",
                "Saut d'Éclat",
                "Assaut Ténébreux",
                "Protection des Ombres"
            ]
        },
        "light-bringer": {
            name: "Porteur de Lumière",
            image: "game/img/light-bringer.png",
            description: "Le champion de la lumière, brûlant les ténèbres avec son énergie divine.",
            skills: [
                "Éclat Divin",
                "Lumière Purificatrice",
                "Bouclier de Lumière",
                "Rayon du Soleil"
            ]
        }
    };
    
    return heroes[heroName] || { name: "Héros Inconnu", description: "Informations non disponibles" };
}

function getMapData(mapName) {
    const maps = {
        "forest-of-echoes": {
            name: "Forêt des Échos",
            image: "game/img/forest-of-echoes.png",
            description: "Un lieu mystérieux où les souvenirs prennent vie. Les arbres résonnent avec les échos du passé.",
            enemies: [
                "Spectre de l'Écho",
                "Arbre Maudit",
                "Esprit des Souvenirs"
            ]
        },
        "caverns-of-memory": {
            name: "Cavernes de Mémoire",
            image: "game/img/caverns-of-memory.png",
            description: "Des grottes où les souvenirs du passé sont enfermés. Un endroit dangereux mais riche en trésors.",
            enemies: [
                "Golem des Souvenirs",
                "Ombre de la Mémoire",
                "Champion du Passé"
            ]
        },
        "palace-of-light": {
            name: "Palais de Lumière",
            image: "game/img/palace-of-light.png",
            description: "Le sanctuaire de la lumière, où les gardiens se rassemblent pour protéger le royaume."},