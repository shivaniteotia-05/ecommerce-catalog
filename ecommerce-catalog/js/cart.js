const cartContainer =
    document.getElementById("cart-items");

let cart =
    JSON.parse(localStorage.getItem("cart"))
    || [];

async function loadCart(){

    const response = await fetch(
        "https://fakestoreapi.com/products"
    );

    const products = await response.json();

    const cartProducts = products.filter(product =>
        cart.includes(product.id)
    );

    if(cartProducts.length === 0){
        cartContainer.innerHTML =
            "<h2>Your cart is empty</h2>";
        return;
    }

    cartProducts.forEach(product => {

        cartContainer.innerHTML += `
            <div class="cart-card">

                <h3>${product.title}</h3>

                <p>Price: $${product.price}</p>

            </div>
        `;

    });

}

loadCart();