"use client"

import { useState } from "react"

export default function Home(){

const[city,setCity]=useState("")
const[weather,setWeather]=useState<any>(null)

const getWeather=async()=>{

const apiKey="cfb790cfd3b30b8bbdd26c32226e10f3"

const res=await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
)

const data=await res.json()

setWeather(data)

}

return(

<div style={{
minHeight:"100vh",
display:"flex",
flexDirection:"column",
alignItems:"center",
justifyContent:"center",
backgroundImage:"url('https://images.unsplash.com/photo-1504608524841-42fe6f032b4b')",
backgroundSize:"cover",
backgroundPosition:"center"
}}>

<h1 style={{
color:"white",
fontSize:"48px",
marginBottom:"25px",
textShadow:"0 4px 10px rgba(0,0,0,0.7)"
}}>
Weather Dashboard
</h1>

<div style={{
background:"rgba(0,0,0,0.45)",
padding:"35px",
borderRadius:"18px",
textAlign:"center",
color:"white",
width:"380px",
backdropFilter:"blur(15px)",
boxShadow:"0 10px 40px rgba(0,0,0,0.6)"
}}>

<div style={{display:"flex",gap:"10px",justifyContent:"center"}}>

<input
placeholder="Enter city"
value={city}
onChange={(e)=>setCity(e.target.value)}
style={{
padding:"10px",
borderRadius:"8px",
border:"none",
width:"220px"
}}
/>

<button
onClick={getWeather}
style={{
padding:"10px 18px",
background:"#00aaff",
border:"none",
color:"white",
borderRadius:"8px",
cursor:"pointer"
}}
>
Search
</button>

</div>

{weather && weather.main &&(

<div style={{marginTop:"25px"}}>

<h2 style={{fontSize:"28px"}}>{weather.name}</h2>

<img
src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
/>

<h3 style={{
fontSize:"40px",
margin:"10px 0"
}}>
{weather.main.temp}°C
</h3>

<p style={{fontSize:"18px",marginBottom:"20px"}}>
{weather.weather[0].main}
</p>

<div style={{
display:"grid",
gridTemplateColumns:"1fr 1fr",
gap:"15px",
marginTop:"10px"
}}>

<div>
<p style={{opacity:0.8}}>Humidity</p>
<h4>{weather.main.humidity}%</h4>
</div>

<div>
<p style={{opacity:0.8}}>Wind</p>
<h4>{weather.wind.speed} m/s</h4>
</div>

<div>
<p style={{opacity:0.8}}>Feels Like</p>
<h4>{weather.main.feels_like}°C</h4>
</div>

<div>
<p style={{opacity:0.8}}>Pressure</p>
<h4>{weather.main.pressure} hPa</h4>
</div>

</div>

</div>

)}

</div>

</div>

)

}