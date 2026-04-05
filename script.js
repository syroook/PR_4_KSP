let cart = [];

function saveCartToLocalStorage() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
}

const calculateTotal = () => {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total = total + Number(cart[i]); 
  }
  return total;
};



const renderCart = () => {
  const cartDiv = document.getElementById("cart"); 
  const totalP = document.getElementById("cart-total");
  
  cartDiv.innerHTML = ""; 
  
  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Корзина пуста</p>";
  } else {
    const ul = document.createElement("ul"); 
    
    for (let i = 0; i < cart.length; i++) {
      const li = document.createElement("li"); 
      li.textContent = "Товар " + (i + 1) + ": " + cart[i] + " руб. ";
      
      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Удалить";
      
      removeBtn.setAttribute("data-index", i); 
      
      removeBtn.addEventListener("click", function() {
        const index = this.getAttribute("data-index"); 
        cart.splice(index, 1); 
        renderCart(); 
        saveCartToLocalStorage();
      });
      
      li.appendChild(removeBtn);
      ul.appendChild(li); 
    }
    
    cartDiv.appendChild(ul); 
  }
  
  const total = calculateTotal();
  totalP.textContent = "Итого: " + total + " руб.";
};

window.onload = function() { 
  loadCartFromLocalStorage();
  const addButtons = document.querySelectorAll(".add-to-cart"); 
  
  for (let i = 0; i < addButtons.length; i++) {
    addButtons[i].addEventListener("click", function() { 
      const button = this;
      
      const productDiv = button.parentElement;
      
      const priceValue = productDiv.dataset.price;
      
      const price = Number(priceValue);
      
      cart.push(price);
      
      renderCart();
      saveCartToLocalStorage();
    });
  }

  const clearBtn = document.getElementById("clear-cart-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", function() {
      cart = [];
      renderCart();
      saveCartToLocalStorage();
    });
  }

  const checkoutBtn = document.getElementById("checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function() {
      if (cart.length === 0) {
        alert("Корзина пуста"); 
      } else {
        alert("Оплата прошла успешно!");
        cart = [];
        renderCart();
        saveCartToLocalStorage();
      }
    });
  }

  const filterSelect = document.getElementById("categoryFilter"); 
  const products = document.querySelectorAll(".product"); 

  if (filterSelect) {
    filterSelect.addEventListener("change", function() {
      const selectedCategory = filterSelect.value;
      
      for (let i = 0; i < products.length; i++) {
        const productCategory = products[i].dataset.category;
        
        if (selectedCategory === "all" || productCategory === selectedCategory) {
          products[i].style.display = "block"; 
        } else {
          products[i].style.display = "none";
        }
      }
    });
  }
};

