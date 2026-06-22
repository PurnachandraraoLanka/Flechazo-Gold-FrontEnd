import { useState } from "react";

function Profile({

profile,
setProfile,
setShowProfile

}){

const [data,setData]=useState(profile);

const save=()=>{

setProfile(data);

setShowProfile(false);

};

return(

<div className="bg-light min-vh-100">

<div className="container pt-5">

<div
className="
card
shadow-lg
rounded-5
border-0
p-5
mx-auto
"
style={{
maxWidth:"700px"
}}
>

<h1 className="text-center mb-5">

👤 My Profile

</h1>

<label>Name</label>

<input

className="form-control mb-4"

value={data.name}

onChange={(e)=>

setData({

...data,

name:e.target.value

})

}

/>

<label>Phone</label>

<input

className="form-control mb-4"

value={data.phone}

onChange={(e)=>

setData({

...data,

phone:e.target.value

})

}

/>

<label>Address</label>

<textarea

rows="4"

className="form-control mb-4"

value={data.address}

onChange={(e)=>

setData({

...data,

address:e.target.value

})

}

/>

<button

className="
btn
btn-warning
btn-lg
w-100
"

onClick={save}

>

Save

</button>

</div>

</div>

</div>

);

}

export default Profile;