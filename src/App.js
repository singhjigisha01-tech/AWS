
import './App.css';
import Header from './component/Header';
import { Routes, Route } from "react-router-dom"
import Home from './pages/Home';
import About from './pages/About';
import Student from './pages/Student';
import Contact from './pages/Contact';
import Event from './pages/Event';
import Footer from './component/Footer';
import Login from './pages/Login';
import Register from './pages/Register';
function App() {
  return (
    <>
    <Header></Header>
    <Routes>
      <Route path='/' element={<Home></Home>} ></Route>
      <Route path='/About' element={<About/>}></Route>
      <Route path='/Student' element={<Student/>}></Route>
       <Route path='/Contact' element={<Contact/>}></Route>
       <Route path='/Event' element={<Event/>}></Route>
       <Route path='/Login' element={<Login/>}></Route>
       <Route path='/Register' element={<Register/>}></Route>

    </Routes>
    <Footer></Footer>
    </>
     );
}

export default App;
