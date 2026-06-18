import './App.css';
import Home from './Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Ticket from './Component/Ticket';
import Login from './Details/Login';
import Register from './Details/Register';
import { useState } from 'react';
import Navbar from './Component/Navbar';

function App() {
  let [user, setUser] = useState({ userName: "", email: "" });

  return (
    <div className="App">
      <BrowserRouter>
      
        <Routes>
          <Route path="/home" element={<Home user={user} setUser={setUser} />} />
          <Route path="/ticket" element={<Ticket />} />
          <Route path="/" element={<Login user={user} setUser={setUser} />} />
          <Route path="/register" element={<Register setUser={setUser} />} />
         
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

