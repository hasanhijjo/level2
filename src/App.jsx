import './App.css'
import './Theme.css'
import { useReducer } from 'react';
import { FaRegSun ,FaRegMoon } from "react-icons/fa6";
import { Link } from "react-router";
const initialdata = {name:"abu kareem", level:1,count:0,theme:"light"};
const reducer = (state, action) => {
  switch(action.type){
    case "CHANGE_NAME":
      return {...state, name: action.newValue};
    case "CHANGE_LEVEL":
return {...state, level: action.newValue}
case "CHANGE_THEME":
      return {
        ...state,
        theme: action.newValue
      };
      default:
        return state;
  }
};
function App() {
const [Data, dispatch] = useReducer(reducer,initialdata );
  return (
    <div className={`App ${Data.theme}`}>
          <h1>hi {Data.name}</h1>
          <button className="goldbutton" onClick={() => {
          dispatch({ type: "CHANGE_NAME", newValue:"Hasan" });
          }}>change name</button>
          <br/>
          <h1> we are stady in level {Data.level} </h1>
          <button className="goldbutton" onClick={() => {
            dispatch({ type: "CHANGE_LEVEL", newValue:"2" })
          }} >change level</button>
          <br/>
        <button className="goldbutton" >Counter {Data.count}</button>
        <br/>
        <div className="theme-buttons">
  <button
    className="theme-btn dark"
    onClick={() => dispatch({ type: "CHANGE_THEME", newValue: "dark" })}
  > Dark</button>
  <button
    className="theme-btn light"
    onClick={() => dispatch({ type: "CHANGE_THEME", newValue: "light" })}
  > Light</button>
  <button
    className="theme-btn green"
    onClick={() => dispatch({ type: "CHANGE_THEME", newValue: "green" })}
  > Green</button>
  <button
    className="theme-btn"
onClick={() =>
  dispatch({
    type: "CHANGE_THEME",
    newValue: Data.theme === "dark" ? "light" : "dark"
  })
}
  >
  {Data.theme === "dark" ? <FaRegMoon />: <FaRegSun />}   
  </button>
</div>
<br/>
<Link className="goldbutton" to="/Home">
  Go to Home
</Link>
    </div>
  )
}

export default App
