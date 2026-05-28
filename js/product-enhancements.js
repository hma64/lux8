/**
 * product-enhancements.js — Améliorations des cartes produits
 * - Ajoute les boutons favoris
 * - Gère l'affichage des prix réduits
 * - Améliore l'interactivité des cartes
 */

export function enhanceProductCards() {
  const productCards = document.querySelectorAll('[data-product-id]');
  
  productCards.forEach(card => {
    // Ajouter le bouton favoris si absent
    if (!card.querySelector('.product-card-favorite')) {
      const imageContainer = card.querySelector('.product-card-image');
      if (imageContainer) {
        const favoriteBtn = document.createElement('button');
        favoriteBtn.className = 'product-card-favorite';
        favoriteBtn.type = 'button';
        favoriteBtn.innerHTML = 'f';
        favoriteBtn.setAttribute('aria-label', 'Ajouter aux favoris');
        
        favoriteBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleFavorite(card, favoriteBtn);
        });
        
        imageContainer.appendChild(favoriteBtn);
      }
    }
    
    // Améliorer l'affichage des prix
    const priceElement = card.querySelector('[data-price]');
    if (priceElement) {
      const originalPrice = parseFloat(priceElement.dataset.price);
      const discountPercent = parseFloat(priceElement.dataset.discount || 0);
      
      if (discountPercent > 0) {
        const discountedPrice = originalPrice * (1 - discountPercent / 100);
        
        // Créer la structure de prix avec réduction
        const priceContainer = document.createElement('div');
        priceContainer.className = 'product-card-price';
        priceContainer.innerHTML = `
          <span class="product-card-price-original">${originalPrice.toFixed(2)} DT</span>
          <span class="product-card-price-current">${discountedPrice.toFixed(2)} DT</span>
        `;
        
        priceElement.replaceWith(priceContainer);
      }
    }
  });
}

function toggleFavorite(card, btn) {
  const productId = card.dataset.productId;
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  
  if (favorites.includes(productId)) {
    // Retirer des favoris
    favorites.splice(favorites.indexOf(productId), 1);
    btn.classList.remove('active');
  } else {
    // Ajouter aux favoris
    favorites.push(productId);
    btn.classList.add('active');
  }
  
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

export function renderProductCard(product) {
  const isFavorite = JSON.parse(localStorage.getItem('favorites') || '[]').includes(product.id);
  
  const card = document.createElement('div');
  card.className = 'product-card';
  card.dataset.productId = product.id;
  
  const discountPercent = product.discount || 0;
  const discountedPrice = product.price * (1 - discountPercent / 100);
  
  card.innerHTML = `
    <div class="product-card-image">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      <button class="product-card-favorite ${isFavorite ? 'active' : ''}" type="button" aria-label="Ajouter aux favoris">f</button>
    </div>
    <div class="product-card-content">
      <h3 class="product-card-name">${product.name}</h3>
      <div class="product-card-price">
        ${discountPercent > 0 ? `
          <span class="product-card-price-original">${product.price.toFixed(2)} DT</span>
          <span class="product-card-price-current">${discountedPrice.toFixed(2)} DT</span>
        ` : `
          <span class="product-card-price-current">${product.price.toFixed(2)} DT</span>
        `}
      </div>
    </div>
  `;
  
  // Ajouter l'événement favoris
  const favoriteBtn = card.querySelector('.product-card-favorite');
  favoriteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorite(card, favoriteBtn);
  });
  
  // Ajouter l'événement de clic pour ouvrir le produit
  card.addEventListener('click', () => {
    window.location.href = `product.html?id=${product.id}`;
  });
  
  return card;
}
