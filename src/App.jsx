import { useState, useEffect } from "react";
import grace from "./assets/grace.jpg";
import "./App.css";

export default function App() {

const [open,setOpen] = useState(false);
const [text,setText] = useState("");

const message =
"Hi Grace. I made this little website just for you. I like the little things about you — your curiosity, your love for music, and how you care about people. I hope this small gift makes you smile 💜";

useEffect(()=>{

if(open){

let i = 0;

const interval = setInterval(()=>{

setText(message.slice(0,i));

i++;

if(i > message.length){
clearInterval(interval);
}

},35);

}

},[open]);

return(

<div className="app">

<div className="background"></div>

<section className="hero">

<h1 className="name">Grace 💜</h1>

<p className="subtitle">
A small website made just for you
</p>

<img src={grace} alt="Grace" className="photo"/>

<button
className="giftButton"
onClick={()=>setOpen(true)}
> 
Openyour gift 🎁
</button>

</section>

{open &&

<section className="messageCard">

<p>{text}</p>

</section>

}

<section className="grid">

<div className="card">
<h3>🎵 Favorite Song</h3>
<p>I Love You, I'm Sorry — Gracie Abrams</p>
</div>

<div className="card">
<h3>🍽 Favorite Food</h3>
<p>Pounded Yam</p>
</div>

</section>

<section className="reasons">

<h2>Things that make you special</h2>

<div className="reasonGrid">

<div>💜 You love learning new things</div>
<div>🎵 You enjoy music and singing</div>
<div>👨‍👩‍👧 You care about your family</div>
<div>😊 You laugh a lot</div>
<div>🧠 You're observant</div>
<div>🌸 You're peaceful</div>

</div>

</section>

</div>

)

}
