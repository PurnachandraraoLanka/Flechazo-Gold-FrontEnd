import Navbar from "../components/Navbar";
import Cart from "./Cart";
import Profile from "./Profile";
import Orders from "./Orders";
import "./Home.css";

import { useState } from "react";

import biryani1 from "../assets/images/biryani1.avif";
import biryani2 from "../assets/images/biryani2.avif";
import biryani3 from "../assets/images/biryani3.avif";
import starter1 from "../assets/images/starter1.avif";
import starter2 from "../assets/images/starter2.avif";

import image1 from "../assets/images/image1.avif";
import image2 from "../assets/images/image2.avif";
import image3 from "../assets/images/image3.avif";
import image4 from "../assets/images/image4.avif";
import image5 from "../assets/images/image5.avif";
import image6 from "../assets/images/image6.avif";
import image7 from "../assets/images/image7.avif";
import image8 from "../assets/images/image8.avif";
import image9 from "../assets/images/image9.avif";
import image10 from "../assets/images/image10.avif";
import image11 from "../assets/images/image11.avif";
import image12 from "../assets/images/image12.avif";
import image13 from "../assets/images/image13.avif";
import image14 from "../assets/images/image14.avif";
import image15 from "../assets/images/image15.avif";
import image16 from "../assets/images/image16.avif";
import image17 from "../assets/images/image17.avif";
import image18 from "../assets/images/image18.avif";
import image19 from "../assets/images/image19.avif";
import image20 from "../assets/images/image20.webp";
import image21 from "../assets/images/image21.avif";
import image22 from "../assets/images/image22.avif";
import image23 from "../assets/images/image23.avif";
import image24 from "../assets/images/image24.avif";
import image25 from "../assets/images/image25.avif";
import image26 from "../assets/images/image26.avif";
import image27 from "../assets/images/image27.webp";

import drink1 from "../assets/images/drink1.avif";
import drink2 from "../assets/images/drink2.avif";
import drink3 from "../assets/images/drink3.avif";
import drink4 from "../assets/images/drink4.avif";
import drink5 from "../assets/images/drink5.avif";
import drink6 from "../assets/images/drink6.avif";
import drink7 from "../assets/images/drink7.avif";
import drink8 from "../assets/images/drink8.avif";
import drink9 from "../assets/images/drink9.avif";
import drink10 from "../assets/images/drink10.avif";
import drink11 from "../assets/images/drink11.avif";
import drink12 from "../assets/images/drink12.avif";

function Home(){

const [cart,setCart]=useState([]);
const [showCart,setShowCart]=useState(false);
const [showProfile,setShowProfile]=useState(false);
const [showOrders,setShowOrders]=useState(false);

const [profile,setProfile]=useState({
name:"",
phone:"",
address:""
});

const [orders,setOrders]=useState([]);

const slider=[
biryani1,
biryani2,
biryani3,
starter1,
starter2
];

const foods=[
image1,image2,image3,
image4,image5,image6,
drink1,drink2,drink3,
image7,image8,image9,
image10,image20,image19,
drink4,drink5,drink6,
image18,image17,image16,
image15,image14,image13,
drink7,drink8,drink9,
image12,image11,image21,
image22,image23,image24,
drink10,drink11,drink12,
image25,image26,image27
];

const prices=[
149,179,199,
229,249,279,
299,349
];

const addToCart=(img,index)=>{

setCart([
...cart,
{
id:Date.now(),
image:img,
name:`Food ${index+1}`,
price:prices[index%8]
}
]);

};

if(showCart){

return(

<Cart

cart={cart}

setCart={setCart}

orders={orders}

setOrders={setOrders}

profile={profile}

setShowProfile={setShowProfile}

setShowOrders={setShowOrders}

setShowCart={setShowCart}

removeFromCart={(id)=>

setCart(

cart.filter(
item=>

item.id!==id

)

)

}

/>

);

}

if(showProfile){

return(

<Profile
profile={profile}
setProfile={setProfile}
setShowProfile={setShowProfile}
/>

);

}

if(showOrders){

return(

<Orders
orders={orders}
profile={profile}
setShowOrders={setShowOrders}
/>

);

}

return(

<div
style={{
background:"#faf7ef"
}}
>

<Navbar
cart={cart}
orders={orders}
setShowCart={setShowCart}
setShowProfile={setShowProfile}
setShowOrders={setShowOrders}
/>

<div style={{paddingTop:"90px"}}>

<div
id="foodSlider"
className="carousel slide"
data-bs-ride="carousel"
>

<div className="carousel-inner">

{

slider.map((img,index)=>(

<div
key={index}
className={`carousel-item ${index===0?"active":""}`}
>

<img
src={img}
className="w-100"
style={{
height:"80vh",
objectFit:"cover"
}}
/>

</div>

))

}

</div>

</div>


<div className="container my-5">

<div
className="rounded-5 p-5 shadow"

style={{
background:
"linear-gradient(to right,#d4af37,#f4d06f)"
}}
>

<h1 className="fw-bold">

🍽 Flechazo Gold

</h1>

<p className="fs-5">

Premium Restaurant • Fast Delivery • Luxury Experience

</p>

</div>

</div>


<div className="container">

<h1
className="text-center fw-bold mb-5"
style={{
color:"#b8860b"
}}
>

Popular Foods

</h1>

<div className="row">

{

foods.map(
(item,index)=>(

<div
key={index}
className="col-lg-4 mb-5"
>

<div

className="
card
border-0
shadow-lg
rounded-5
overflow-hidden
food-card
"

style={{
background:"#fff"
}}

>

<img

src={item}

className="food-image"

style={{

height:"280px",

objectFit:"cover"

}}

/>

<div className="card-body text-center">

<h4
style={{
color:"#000"
}}
>

Food {index+1}

</h4>

<h2
style={{
color:"#111"
}}
>

₹{prices[index%8]}/-

</h2>

<div
style={{
color:"#d4af37",
fontSize:"22px"
}}
>

★★★★★

</div>

<button

className="
btn
w-100
mt-3
rounded-pill
"

style={{
background:"#d4af37",
color:"#000",
fontWeight:"700"
}}

onClick={()=>

addToCart(
item,
index
)

}

>

🛒 Add To Cart

</button>

</div>

</div>

</div>

)

)

}

</div>

</div>


<div
className="text-center p-5 mt-5"

style={{
background:"#111",
color:"#d4af37"
}}
>

<h2>

Flechazo Gold

</h2>

<p>

Luxury Restaurant Experience

</p>

</div>

</div>

</div>

);

}

export default Home;