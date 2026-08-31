const cartContainer = document.getElementById("cart-container");

const cart = JSON.parse(localStorage.getItem("cart")) || [];

if (cart.length > 0) {

    cart.forEach((product, index) => {

        const div = document.createElement("div");
        div.classList.add("cart-item");

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.title;

        const details = document.createElement("div");
        details.classList.add("cart-details");

        const title = document.createElement("h1");
        title.innerText = product.title;

        const price = document.createElement("h2");
        price.innerText = `$${product.price}`;

        const removeBtn = document.createElement("button");
        removeBtn.innerText = "Remove";

        removeBtn.addEventListener("click", () => {

            cart.splice(index, 1);

            localStorage.setItem("cart", JSON.stringify(cart));

            div.remove();

            if (cart.length === 0) {
                cartContainer.innerHTML = "<h2>Your cart is empty</h2>";
            }
        });

        details.appendChild(title);
        details.appendChild(price);
        details.appendChild(removeBtn);

        div.appendChild(img);
        div.appendChild(details);

        cartContainer.appendChild(div);
    });

} else {
    cartContainer.innerHTML = "<h2>Your cart is empty</h2>";
}