const products = [
  {
    name: 'Tabla Surf Shortboard',
    price: 399.99,
    stars: 4.8,
    reviews: 85,
    seller: 'Surfboards Pro',
    image: 'tabla1.jpg',
    category: 'tablas'
  },
  {
    name: 'Tabla Surf Longboard',
    price: 449.99,
    stars: 4.6,
    reviews: 60,
    seller: 'Ocean Gear',
    image: 'tabla2.jpg',
    category: 'tablas'
  },
  {
    name: 'Gorra Malibú',
    price: 29.99,
    stars: 4.5,
    reviews: 50,
    seller: 'SurfLine',
    image: 'gorra1.jpg',
    category: 'gorras'
  },
  {
    name: 'Gorra Negra',
    price: 34.99,
    stars: 4.7,
    reviews: 45,
    seller: 'FCS',
    image: 'gorra2.jpg',
    category: 'gorras'
  },
  {
    name: 'Neopreno Negro',
    price: 199.99,
    stars: 4.9,
    reviews: 30,
    seller: 'Long Surf Co',
    image: 'neopreno1.jpg',
    category: 'neoprenos'
  },
  {
    name: 'Neopreno Blanco',
    price: 179.99,
    stars: 4.4,
    reviews: 40,
    seller: 'Surfboards Pro',
    image: 'neopreno2.jpg',
    category: 'neoprenos'
  },
  {
    name: 'Chanclas Marrones',
    price: 39.99,
    stars: 4.8,
    reviews: 35,
    seller: 'Ocean Gear',
    image: 'chanclas1.jpg',
    category: 'zapatillas'
  },
  {
    name: 'Funda Gris',
    price: 89.99,
    stars: 4.5,
    reviews: 55,
    seller: 'SurfLine',
    image: 'funda.jpg',
    category: 'accesorios'
  },
  {
    name: 'Gafas de Sol Negras',
    price: 79.99,
    stars: 4.6,
    reviews: 25,
    seller: 'FCS',
    image: 'gafas1.jpg',
    category: 'accesorios'
  },
  {
    name: 'Gafas de Sol Marrones',
    price: 89.99,
    stars: 4.4,
    reviews: 20,
    seller: 'Long Surf Co',
    image: 'gafas2.jpg',
    category: 'accesorios'
  }
]

const container = document.getElementById('products-container')
const maxPriceInput = document.getElementById('max-price')
const minStarsSelect = document.getElementById('min-stars')
const categoryFilterSelect = document.getElementById('category-filter') // Cambiado
const applyFiltersBtn = document.getElementById('apply-filters')

// Función para pintar productos
function renderProducts(list) {
  const template = document.getElementById('product-template')
  container.innerHTML = ''

  if (list.length === 0) {
    container.innerHTML =
      '<p class="no-products">No se encontraron productos con estos filtros</p>'
    return
  }

  list.forEach((p) => {
    const clone = template.content.cloneNode(true)

    clone.querySelector('img').src = p.image
    clone.querySelector('img').alt = p.name
    clone.querySelector('h3').textContent = p.name
    clone.querySelector('.price').textContent = `${p.price.toFixed(2)} €`
    clone.querySelector(
      '.stars'
    ).textContent = `⭐ ${p.stars} (${p.reviews} reseñas)`
    clone.querySelector('.seller').textContent = `Vendido por: ${p.seller}`
    clone.querySelector('.category').textContent = `Categoría: ${p.category}`

    container.appendChild(clone)
  })
}

// Pintar productos iniciales
renderProducts(products)

// BENEFICIOS
const benefits = [
  'Devoluciones hasta 100 días después de la compra',
  'Garantía tablas: si no hay feeling, ¡cámbiala!',
  'Envío gratuito para pedidos superiores a 50 €'
]

const benefitsSection = document.querySelector('.benefits')
benefits.forEach((b) => {
  const div = document.createElement('div')
  div.textContent = b
  benefitsSection.appendChild(div)
})

// FILTROS (ahora por categoría)
applyFiltersBtn.addEventListener('click', () => {
  const maxPrice = parseFloat(maxPriceInput.value) || Infinity
  const minStars = parseFloat(minStarsSelect.value)
  const category = categoryFilterSelect.value // Filtro por categoría

  const filtered = products.filter(
    (p) =>
      p.price <= maxPrice &&
      p.stars >= minStars &&
      (category === 'all' || p.category === category) // Filtro por categoría
  )

  renderProducts(filtered)
})

// FILTRO RÁPIDO POR CATEGORÍAS (Menú superior)
const categoryLinks = document.querySelectorAll('.top-nav a')

categoryLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault()

    // Remover clase active de todos los links
    categoryLinks.forEach((l) => l.classList.remove('active'))

    // Agregar clase active al link clickeado
    link.classList.add('active')

    const category = link.textContent.toLowerCase()

    // Actualizar el select de categoría
    categoryFilterSelect.value = category

    // Aplicar filtros automáticamente
    applyFiltersBtn.click()
  })
})

// Botón para mostrar todos los productos
const showAllBtn = document.createElement('button')
showAllBtn.textContent = 'Mostrar todos'
showAllBtn.style.marginTop = '10px'
showAllBtn.style.padding = '0.5rem'
showAllBtn.style.backgroundColor = '#ff7f50'
showAllBtn.style.color = 'white'
showAllBtn.style.border = 'none'
showAllBtn.style.borderRadius = '5px'
showAllBtn.style.cursor = 'pointer'

showAllBtn.addEventListener('click', () => {
  // Resetear todos los filtros
  maxPriceInput.value = ''
  minStarsSelect.value = '0'
  categoryFilterSelect.value = 'all'
  categoryLinks.forEach((l) => l.classList.remove('active'))
  renderProducts(products)
})

// Agregar botón al contenedor de filtros
document.getElementById('filters').appendChild(showAllBtn)
