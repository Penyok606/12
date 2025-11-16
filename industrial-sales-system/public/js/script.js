document.addEventListener('DOMContentLoaded', () => {
  fetch('/api/products')
    .then(response => response.json())
    .then(products => {
      const productsDiv = document.getElementById('products');
      products.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <p>Ціна: ${product.price} грн</p>
          <button onclick="addToCart('${product._id}')">Додати в кошик</button>
        `;
        productsDiv.appendChild(div);
      });
    });

  document.getElementById('search').addEventListener('input', (e) => {
    const search = e.target.value.toLowerCase();
    document.querySelectorAll('.product').forEach(product => {
      const name = product.querySelector('h3').textContent.toLowerCase();
      product.style.display = name.includes(search) ? 'block' : 'none';
    });
  });
});

function addToCart(productId) {
  // Логіка додавання в кошик (зберігання в localStorage або відправка на сервер)
  console.log(`Додано товар ${productId} до кошика`);
}