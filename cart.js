// JS by Revanth - Thiranex Task 5

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cart-items");

if(cart.length === 0){
  cartContainer.innerHTML = "<h2 style='text-align:center; margin-top:50px;'>Your Cart Is Empty - Revanth</h2>";
}
else{
  cart.forEach(item => {
    cartContainer.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
      </div>
    `;
  });
}

// Made by Revanth - Task 5 Capstone