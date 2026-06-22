function Cart({

cart,
removeFromCart,
setShowCart,

orders,
setOrders,

setCart,
setShowOrders,

profile,
setShowProfile

}){

const placeOrder=()=>{

if(

!profile.name ||

!profile.phone ||

!profile.address

){

alert(
"Please complete Profile details before placing order"
);

setShowCart(false);

setShowProfile(true);

return;

}

const newOrder={

id:Date.now(),

customer:profile,

items:cart,

delivery:"30–45 Minutes"

};

setOrders([

...orders,

newOrder

]);

setCart([]);

setShowCart(false);

setShowOrders(true);

};

return(

<div className="container py-5">

<button

className="btn btn-dark rounded-pill mb-4"

onClick={()=>

setShowCart(false)

}

>

← Back

</button>

<h1 className="fw-bold mb-5">

🛒 My Cart

</h1>

{

cart.length===0 ?

(

<div className="text-center">

<h2>

No Food Added

</h2>

</div>

)

:

(

<>

{

cart.map(
(item)=>(

<div

key={item.id}

className="
card
shadow
rounded-5
border-0
p-4
mb-4
"

>

<div className="row align-items-center">

<div className="col-md-3">

<img

src={item.image}

className="w-100 rounded-5"

style={{

height:"180px",

objectFit:"cover"

}}

/>

</div>

<div className="col-md-6">

<h3>

{item.name}

</h3>

<h4>

₹{item.price}/-

</h4>

<p>

Premium Restaurant Item

</p>

</div>

<div className="col-md-3">

<button

className="btn btn-danger w-100 rounded-pill"

onClick={()=>

removeFromCart(
item.id
)

}

>

Remove

</button>

</div>

</div>

</div>

)

)

}

<div
className="
card
shadow-lg
rounded-5
p-5
border-0
"
>

<h2>

Total ₹{

cart.reduce(

(sum,item)=>

sum+item.price,

0

)

}/-

</h2>

<button

className="
btn
btn-success
btn-lg
rounded-pill
mt-4
"

onClick={placeOrder}

>

📦 Place Order

</button>

</div>

</>

)

}

</div>

);

}

export default Cart;