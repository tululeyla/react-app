 import { useState } from "react";

 export default function ProfileCard(
  {name,role,location, handleDelete}
){
const [ endorsed , setEndorsed] = useState(false);


return (

<div  style = {{ border: "1px solid #ccc", padding: "20px", borderRadius: "5px" , backgroundColor: "#f9f9f9", boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)" }}>

<h1>{name}</h1>

<p>{role}</p>

<p>{location}</p>
<button 
onClick={() =>
  setEndorsed(prev => !prev)
}
 style = {{ backgroundColor: endorsed ? "green" : "blue", color: "white", padding: "10px", border: "none", borderRadius: "5px", cursor: "pointer" }}
>{endorsed ? "Endorsed" : "Endorse"}</button>
<button style = {{ backgroundColor: "red", color: "white", padding: "10px", border: "none", marginLeft: "10px", borderRadius: "5px", cursor: "pointer" }}
onClick = {handleDelete}
>Delete</button>
</div>

)

}