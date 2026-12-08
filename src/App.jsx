import ProfileCard from "./ProfileCard";
import { useState } from "react";

const profile = [
    {
      id:1,
      name:"Leyla",
      role:"Programmer",
      location:"Addis Ababa"
    },
     {
      id:2,
      name:"Kero",
      role:"Accountant and sociologist",
      location:"Addis Ababa"
    },
     {
      id:3,
      name:"Seba",
      role:"Accountant",
      location:"Addis Ababa"
    },
    {
      id:4,
      name:"chali",
      role:"Pharmacist",
      location:"Shashemene"
    },
    {
      id:5,
      name:"Loti",
      role:"Midwife",
      location:"Addis Ababa"
    },
    {
      id:6,
      name:"Feti",
      role:"Pharmacist",
      location:"Shashemene"
    },
    {
      id:7,
      name:"Tihun",
      role:"software engineer",
      location:"Arba Minch"
    },
    {
      id:8,
      name:"Semahegn",
      role:"software engineer",
      location:"Arba Minch"
    },
    {
      id:9,
      name:"Leyla",
      role:"Hydrologist",
      location:"Shashemene"
    }
  ]

export default function App(){
  const [ searchQuery, setSearchQuery] = useState('');
  const [ name, setName] = useState("");
  const [ role, setRole] = useState("");
  const [ location, setLocation] = useState("");
  const [ locationFilter, setLocationFilter] = useState("all");
  
const [profileData, setProfileData] = useState(profile);

useState(() => {
  const handleDelete = (id) => {
  setProfileData(prev => prev.filter(user => user.id !== id));
  localStorage.getItem("profiles") && JSON.parse() ;
  return ;
  }

  
}, []);

 

  const filteredProfile = profileData.filter(user => (user.name.toLowerCase().includes(searchQuery.toLowerCase()) || user.role.toLowerCase().includes(searchQuery.toLowerCase())) &&  ((locationFilter === "all" || user.location.toLowerCase() === locationFilter.toLowerCase())
  
    ) )

  return (
    <main style = {{ maxWidth: "1000px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>React Practice Lab</h1>
      <p>Ready to build.</p>
      <input 
      value={searchQuery}
      placeholder="Search here..."
      onChange={(e) => setSearchQuery(e.target.value)}
      />
      <select value={locationFilter} style = {{ marginTop: "10px", padding: "10px", backgroundColor: "#cab5b5", border: "1px solid #ccc", borderRadius: "5px" }} onChange={(e) => setLocationFilter(e.target.value)}>
        <option value="all">All Locations</option>
        {
        [...new Set(profileData.map(loc => loc.location.toLowerCase()))].map(loc => {
        const filteredLoc = loc.split(/\s+/).map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
         return <option key = {filteredLoc} value={filteredLoc}>{filteredLoc}</option>
        })
        }
      </select>
      {(searchQuery !== "" || locationFilter !== "all") &&  <button className = "reset-button" type="button" onClick={() => {
        setSearchQuery("");
        setLocationFilter("all");
      }}>Reset</button> }
      <div className="profile-cards">
          {
       filteredProfile.length === 0 ?<p className = "no-data">No match</p>  : filteredProfile.map(pro => (
          <ProfileCard key = {pro.id} name = {pro.name} role = {pro.role} location = {pro.location} handleDelete={() => handleDelete(pro.id)}/>
        ))
      }
      </div>
      <form
      onSubmit = {(e) => {
        e.preventDefault();
        if(name.trim() === "" || role.trim() === "" || location.trim() === ""){
           alert("Please fill all the fields");
          return;
        }   
        setProfileData(prev => [...prev, {id: Date.now(), name: name.trim(), role: role.trim(), location: location.trim()}]);
        setName("");
        setRole("");
        setLocation("");
      }}
      style={{padding: "20px"}}
      >
        
        <input type="text" value={name} 
        onChange={(e) => setName(e.target.value)
        }
        placeholder=" Enter Name"
        />
      
        <input type="text" value={role} 
        onChange={(e) => setRole(e.target.value)}
        placeholder=" Enter Role" 
        />

        <input type="text" value={location} 
        onChange={(e) => setLocation(e.target.value)}
        placeholder=" Enter Location"
        />
        <button type="submit">Submit</button>
      </form>
      
     
    </main>
  );
}
