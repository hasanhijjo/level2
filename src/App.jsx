import './App.css'
import './Theme.css'
import { useState } from "react";
import { FaRegSun ,FaRegMoon } from "react-icons/fa6";
function App() {

const [name, setName] = useState("hasan");
const [number, setNumber] = useState(1);
const [count,setCont] = useState(0)
const [theme,setTheme] = useState ("dark");
  return (
    <div className={`App ${theme}`}>
          <h1>hi {name}</h1>
          <button className="goldbutton" onClick={()=>setName("abo kareem")} >change name</button>
          <br/>
          <h1> we are stady in level {number}</h1>
          <button className="goldbutton" onClick={()=>setNumber(2)}>change level</button>
          <br/>
        <button className="goldbutton" onClick={()=>setCont(count+1)}>Counter {count}</button>
        <br/>
        <div className="theme-buttons">
  <button className="theme-btn dark" button onClick={() => setTheme("dark")}> Dark</button>
  <button className="theme-btn light" button onClick={() => setTheme("light")}> Light</button>
  <button className="theme-btn green" button onClick={() => setTheme("green")}>🌿 Green</button>
  <button className="theme-btn" onClick={() => setTheme(theme === "dark"?"light":"dark")}  >{theme === "dark" ? <FaRegMoon />: <FaRegSun /> }</button>
</div>
    </div>
  )
}

export default App
