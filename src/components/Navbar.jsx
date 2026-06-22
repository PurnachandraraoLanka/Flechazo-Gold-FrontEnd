import { auth } from "../firebase";
import { signOut } from "firebase/auth";

function Navbar({

cart,
setShowCart,
setShowProfile,
setShowOrders

}){

const logout=async()=>{

await signOut(auth);

window.location.reload();

};

return(

<nav
className="
navbar
navbar-dark
bg-dark
sticky-top
shadow
py-3
"
>

<div className="container-fluid">

<span
className="
navbar-brand
fw-bold
fs-3
"
style={{
color:"#ff7b00"
}}
>
 Flechazo Gold

</span>


<div
className="
d-flex
align-items-center
gap-2
flex-wrap
"
>


<select

className="
btn
btn-outline-light
rounded-pill
"

style={{

width:"170px",

height:"45px"

}}

>

<option>

📍 Vijayawada

</option>

<option>

📍 Hyderabad

</option>

<option>

📍 Bangalore

</option>

<option>

📍 Chennai

</option>

<option>

📍 Mumbai

</option>

</select>



<button

className="
btn
btn-outline-light
rounded-pill
"

onClick={()=>

setShowCart(true)

}

>

🛒 Cart ({cart.length})

</button>



<button

className="
btn
btn-outline-light
rounded-pill
"

onClick={()=>

setShowOrders(true)

}

>

📦 Orders

</button>



<button

className="
btn
btn-outline-light
rounded-pill
"

onClick={()=>

setShowProfile(true)

}

>

👤 Profile

</button>



<button

className="
btn
btn-outline-warning
rounded-pill
"

onClick={logout}

>

Logout

</button>

</div>

</div>

</nav>

);

}

export default Navbar;