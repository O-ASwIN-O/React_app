
import './css/App.css'
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import NavBar from "./components/NavBar";
import {MovieProvider} from "./contexts/MovieContext";
import {Routes,Route} from "react-router-dom";
function App() {
  

  return (
    <MovieProvider>
      <NavBar></NavBar>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/Favorites" element={<Favorites/>}></Route>
        </Routes>
      </main>
   </MovieProvider>
  )
}

export default App
