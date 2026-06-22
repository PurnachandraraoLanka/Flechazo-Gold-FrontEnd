function Orders({

orders,
profile,
setShowOrders

}){

return(

<div
className="container py-5"
style={{
minHeight:"100vh",
background:"#f8f9fa"
}}
>

<button

className="
btn
btn-dark
rounded-pill
mb-5
"

onClick={()=>

setShowOrders(false)

}

>

← Back Home

</button>


<h1
className="
text-center
mb-5
fw-bold
"
style={{
color:"#2d3436"
}}
>

📦 My Orders

</h1>


{

orders.length===0 ?

(

<div

className="
card
border-0
shadow
rounded-5
p-5
text-center
"

>

<h2>

No Orders Yet

</h2>

<p
className="text-muted"
>

Place an order and it will appear here

</p>

</div>

)

:

orders.map(
(order,index)=>(

<div

key={index}

className="
card
border-0
shadow-lg
rounded-5
p-5
mb-5
"

>

<div
className="
d-flex
justify-content-between
"
>

<h2>

✅ Order Placed

</h2>

<h4
style={{
color:"#0d6efd"
}}
>

🚚 30–45 min

</h4>

</div>

<hr/>


<h3
style={{
color:"#2d3436"
}}
>

👤 Delivery Details

</h3>

<p>

<b>Name:</b>

{

order.customer?.name

||

profile?.name

||

"Guest"

}

</p>

<p>

<b>Phone:</b>

{

order.customer?.phone

||

profile?.phone

||

"Not Added"

}

</p>

<p>

<b>Address:</b>

{

order.customer?.address

||

profile?.address

||

"Not Added"

}

</p>

<hr/>


<h3>

🍽 Ordered Items

</h3>


{

order.items?.map(
(item)=>(

<div

key={item.id}

className="
row
align-items-center
mb-4
"

>

<div className="col-md-3">

<img

src={item.image}

className="w-100 rounded-4"

style={{

height:"170px",

objectFit:"cover"

}}

/>

</div>


<div className="col-md-6">

<h4>

{item.name}

</h4>

<h5
style={{
color:"#e67e22"
}}
>

₹{item.price}

</h5>

<p>

Restaurant Special

</p>

</div>

</div>

)

)

}

<hr/>

<h3>

Total ₹{

order.items?.reduce(

(sum,item)=>

sum+item.price,

0

)

}

</h3>

</div>

)

)

}

</div>

);

}

export default Orders;