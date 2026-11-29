const productsGrid = document.getElementById('products-grid');
let productsArray = [];

const url = 'https://uhjilehep.github.io/middle2627Les12/db.json';

fetch(url)
    .then(async function(response) {
        let data = await response.json();
        let products = data.products;
        productsArray = products;
        
        productsGrid.innerHTML = '';

        products.forEach(p => {
            let pElem = document.createElement('div');
            pElem.classList.add('product');
            
            pElem.innerHTML = `
                <h2 class='product-name'>${p.title}</h2>
                <img class='product-photo' src='${p.photoUrl}' alt='${p.title}'>
                <p class='product-price'><b>Price: </b>${p.price}$</p>
                <p class='product-description'><b>Description: </b>${p.description}</p>
                <a href=''>Seller profile</a>
                <button>Buy</button>
            `;
            
            productsGrid.append(pElem);
        });
    })
    .catch(error => console.error('Помилка завантаження товарів:', error));
