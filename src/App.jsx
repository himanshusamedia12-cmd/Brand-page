import { useState } from "react";
import MainContain from "./Componenets/MainContain/MainContain"
import Nevigation from "./Componenets/Navigation/Navigation"
import SideNave from "./Componenets/SideNave/SideNave"
function App() {
   

    const[ismenu,setMenu] = useState(false);


   const navItems = [
          {
              Name: "MENU",
              navlink: "/menu",
          },
          {
              Name: "LOCATION",
              navlink: "/location",
          },
          {
              Name: "ABOUT",
              navlink: "/about",
          },
          {
              Name: "CONTACT",
              navlink: "/contact",
          },
      ];

  return (
  <>

  {ismenu ? < SideNave navItems={navItems} setMenu={setMenu}/>: ""}
  
  <Nevigation navItems={navItems} setMenu={setMenu}/>
  <MainContain/>
  </>
  )
}

export default App
