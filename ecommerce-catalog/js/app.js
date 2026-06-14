const container = document.getElementById("product-container");
const search = document.getElementById("search");

let allProducts = [];

async function fetchProducts(){

    try{

        const response = await fetch(
            "https://fakestoreapi.com/products"
        );

        const products = await response.json();

        allProducts = products;

        displayProducts(products);

    }
    catch(error){
        console.log(error);
    }

}

function displayProducts(products){

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `
            <div class="card">

                <img src="${product.image}" alt="${product.title}">

                <h3>${product.title}</h3>

                <p><strong>$${product.price}</strong></p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });

}

function addToCart(id){

    let cart =
        JSON.parse(localStorage.getItem("cart"))
        || [];

    cart.push(id);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Product added to cart!");
}

search.addEventListener("input", e => {

    const value = e.target.value.toLowerCase();

    const filtered = allProducts.filter(product =>
        product.title.toLowerCase()
        .includes(value)
    );

    displayProducts(filtered);

});

fetchProducts();