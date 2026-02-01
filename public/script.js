const API_URL = 'http://localhost:3000/products';

async function loadProducts() {
    const response = await fetch(API_URL);
    const products = await response.json();
    
    const list = document.getElementById('productList');
    list.innerHTML = ''; 

    products.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <h3>${product.name}</h3>
            <p><strong>Category:</strong> ${product.category} | <strong>Size:</strong> ${product.size || 'N/A'}</p>
            <p><strong>Price:</strong> $${product.price}</p>
            <p><small>ID: ${product._id}</small></p>
            <button class="delete-btn" onclick="deleteProduct('${product._id}')">Delete</button>
        `;
        list.appendChild(div);
    });
}

document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const productData = {
        name: document.getElementById('name').value,
        price: document.getElementById('price').value,
        category: document.getElementById('category').value,
        size: document.getElementById('size').value
    };

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
    });

    if (response.ok) {
        alert('Product Added!');
        document.getElementById('productForm').reset();
        loadProducts();
    } else {
        alert('Error adding product');
    }
});

async function deleteProduct(id) {
    if(!confirm('Are you sure you want to delete this item?')) return;

    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    if (response.ok) {
        loadProducts(); 
    } else {
        alert('Error deleting product');
    }
}

loadProducts();