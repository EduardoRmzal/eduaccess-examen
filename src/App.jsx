import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import HomePage from "./pages/Home/HomePage"
import Equipo from "./pages/Equipo/Equipo"
import Crud from "./pages/crud/crud"
import MainLayout from "./layout/MainLayout"
function App() {
 
  return (
    <Router>
      <MainLayout>
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/Equipo" element={<Equipo />}/>
        <Route path="/crud" element={<Crud />}/>
      </Routes>
      </MainLayout>
    </Router>

  )
  
}

export default App
