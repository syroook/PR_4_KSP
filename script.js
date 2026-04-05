let cart = [];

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
  
  const addButtons = document.querySelectorAll(".add-to-cart"); 
  
  for (let i = 0; i < addButtons.length; i++) {
    addButtons[i].addEventListener("click", function() { 
      const button = this;
      
      const productDiv = button.parentElement;
      
      const priceValue = productDiv.dataset.price;
      
      const price = Number(priceValue);
      
      cart.push(price);
      
      renderCart();
    });
  }

  const clearBtn = document.getElementById("clear-cart-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", function() {
      cart = [];
      renderCart();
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

