var cart = JSON.parse(localStorage.getItem("cart"));
var $section = document.querySelector("section");
drawUi();
function drawUi() {
  for (let i = 0; i < cart.length; i++) {
    $section.innerHTML += ` <div>
            <h2> ${cart[i].product.title} </h2>
            <div>
                <button onclick="inc(cart[${i}])">+</button>
                <button>-</button>
                <h5>${cart[i].qty} </h5>
                <button>delete</button>
            </div>
        </div>
        
        <hr>`;
  }
}

function inc(element) {
    for (let i = 0; i < cart.length; i++) {
       if(cart[i].product.id==element.product.id){
        cart[i].qty++
        localStorage.setItem('cart' , JSON.stringify(cart))
        $section.innerHTML=""
        drawUi()
       }
        
    }
}
