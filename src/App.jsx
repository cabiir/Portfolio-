import { Route, Routes } from "react-router-dom"
import About from "./pages/about"
import Home from "./pages/home"
import Contact from "./pages/contact"
import SeeMore from "./pages/SeeMore"
import Skills from "./pages/Skills"
import AllProjects from "./pages/AllProjects"
import AllEvents from "./pages/AllEvants"
function App (){
  return <Routes>
    <Route path="/"  element ={<Home/>}/> 
    <Route path="/About"  element ={<About/>}/> 
    <Route path="/Contact"  element ={<Contact/>}/> 
    <Route path="/SeeMore"  element ={<SeeMore/>}/> 
    <Route path="/Skills"  element ={<Skills/>}/> 
    <Route path="/View-All"  element ={<AllProjects/>}/> 
    <Route path="/View"  element ={<AllEvents/>}/> 
  </Routes>
}
export default App