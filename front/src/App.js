import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';
import { Route, Routes } from 'react-router-dom';


function App() {
  return (
    <div className="App">
     <Navbar/>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
     </Routes>


    </div>
  );
}



/*card*/
// Crée la structure de la carte
const card = document.createElement('div');
card.className = 'card transition';

// Titre avec description
const h2 = document.createElement('h2');
h2.className = 'transition';
h2.innerHTML = 'Go Back';
card.appendChild(h2);

// Conteneur bouton avec lien
const ctaContainer = document.createElement('div');
ctaContainer.className = 'cta-container transition';
const link = document.createElement('a');
link.href = '/';
link.className = 'cta';
link.textContent = 'Home';
ctaContainer.appendChild(link);
card.appendChild(ctaContainer);

// Cercle décoratif
const circle = document.createElement('div');
circle.className = 'card_circle transition';
card.appendChild(circle);

// Ajouter la carte à un élément existant dans la page, par exemple body
document.body.appendChild(card);


export default App;
