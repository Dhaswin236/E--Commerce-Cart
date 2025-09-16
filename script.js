document.addEventListener('DOMContentLoaded', ()=>{
    const products = [
        {id:1, name:"Product 1", price: 29.99},
        {id:2, name:"Product 2", price: 39.99},
        {id:3, name:"Product 3", price: 49.99}
    ]
    const cart = JSON.parse(localStorage.getItem("cart")) || []
    

    const productList = document.getElementById("product-list")
    const cartItems = document.getElementById("cart-items")
    const emptyCart = document.getElementById("empty-cart")
    const cartTotal = document.getElementById("cart-total")
    const totalPriceD = document.getElementById("total-price")
    const checkoutBtn = document.getElementById("checkout-btn")



    //render the products
    products.forEach(product => {
      const productdiv =  document.createElement('div')
      productdiv.classList.add('product')
      productdiv.innerHTML = `
      <span>${product.name} -$${product.price.toFixed(2)}</span>
      <button data-id="${product.id}">Add to cart</button>`
    

      productList.appendChild(productdiv)
      
    })

    productList.addEventListener('click', (e) => {
        
        if(e.target.tagName === "BUTTON"){
         const productId =  parseInt(e.target.getAttribute('data-id'))
         const product =  products.find(p => p.id === productId)
         addtoCart(product)
         console.log(product);
         
            
        }
        
    })


    function addtoCart(product){
    cart.push(product)
    savecart()
    renderCart(cart);
    

    }

    


    function renderCart() {
        cartItems.innerHTML = ""
        let totalPrice = 0

        if(cart.length >0) {
         emptyCart.classList.add("hidden")
         cartTotal.classList.remove("hidden")
         cart.forEach((item, index) => {
            totalPrice += item.price
          const cartitem =   document.createElement('div')
          cartitem.innerHTML =`${item.name} - $${item.price.toFixed(2)}`

          cartItems.appendChild(cartitem)
          totalPriceD.textContent = `${totalPrice.toFixed(2)}`
          const remove =  cartitem.innerHTML = `${item.name} - $${item.price.toFixed(2)}
          <button class="Remove-btn">Remove Button</button>`

          cartitem.querySelector(".Remove-btn").addEventListener("click", () => {
            cart.splice(index,1)
            savecart()
            renderCart()
          })
          
          cartItems.appendChild(cartitem)


         })
         totalPriceD.textContent = `${totalPrice.toFixed(2)}`

        } else {
            emptyCart.classList.remove("hidden")
            totalPriceD.textContent = `$0.00`
            
        }
    }

    function savecart() {
        localStorage.setItem("cart", JSON.stringify(cart))
    }


    


    checkoutBtn.addEventListener("click", () => {
        cart.length = 0
        alert("Checked Out Successfully")
        savecart()
        renderCart()

    })



})