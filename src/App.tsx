import React, { useState } from 'react';
import './App.css';

const App: React.FC = () => {
  const [spielGestartet, setSpielGestartet] = useState(false);
  const [sidebarLinksOffen, setSidebarLinksOffen] = useState(true);
  const [sidebarRechtsOffen, setSidebarRechtsOffen] = useState(true);
  const pizzakarton = process.env.PUBLIC_URL + "/pics/pizza-box.png";
  const nudelholz = process.env.PUBLIC_URL + "/pics/pizza-dough.png"; 
  const cutter = process.env.PUBLIC_URL + "/pics/pizza-cutter.png"; 
  const dough = process.env.PUBLIC_URL + "/pics/dough.png";
  const topping = process.env.PUBLIC_URL + "/pics/pizza-toppings.png";
  const ofen = process.env.PUBLIC_URL + "/pics/ofen.png";

  const startSpiel = () => {
    setSpielGestartet(true);
  };

  return (
    <div className='container'>
      {spielGestartet ? (
        <div className='spiel-layout'>
          {/* Linke Sidebar (Belagwahl) */}
          <div className={`sidebar left ${sidebarLinksOffen ? 'open' : 'closed'}`}>
            <button className='burger-menu' onClick={() => setSidebarLinksOffen(!sidebarLinksOffen)}>
              <div className={`bar ${sidebarLinksOffen ? 'open' : ''}`}></div>
              <div className={`bar ${sidebarLinksOffen ? 'open' : ''}`}></div>
              <div className={`bar ${sidebarLinksOffen ? 'open' : ''}`}></div>
            </button>
            {sidebarLinksOffen && (
              <div className='sidebar-content-left'>
                <h2>Belagwahl <img src={topping} alt="topping" className="topping-icon" /></h2>
                <ul>
                  <li>Soße</li>
                  <li>Salami</li>
                  <li>Schinken</li>
                  <li>Mozzarella</li>
                  <li>Pilze</li>
                  <li>Käse</li>
                  <li>Oliven</li>
                  <li>Artischocken</li>
                  <li>Peperoni</li>
                  <li>Basilikum</li>
                </ul>
              </div>
            )}
          </div>

          {/* Rechte Sidebar (Pizza-Zubereitung) */}
          <div className={`sidebar right ${sidebarRechtsOffen ? 'open' : 'closed'}`}>
            <button className='burger-menu' onClick={() => setSidebarRechtsOffen(!sidebarRechtsOffen)}>
              <div className={`bar ${sidebarRechtsOffen ? 'open' : ''}`}></div>
              <div className={`bar ${sidebarRechtsOffen ? 'open' : ''}`}></div>
              <div className={`bar ${sidebarRechtsOffen ? 'open' : ''}`}></div>
            </button>
            {sidebarRechtsOffen && (
              <div className='sidebar-content-right'>
                <h2><img src={cutter} alt="cutter" className="cutter-icon" />Pizza-Zubereitung</h2>
                <ul>
                  <li><img src={dough} alt="dough" className="dough-icon" />Teig nehmen</li>
                  <li><img src={nudelholz} alt="Nudelholz" className="nudelholz-icon" />Ausrollen</li>
                  <li><img src={ofen} alt="ofen" className="ofen-icon" />In den Ofen</li>
                  <li><img src={pizzakarton} alt="Pizzakarton" className="pizzakarton-icon" />Verpacken</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className='titel'>
          <h1 className='welcome'>Willkommen bei Pizza Toni</h1>
          <button className='starten' onClick={startSpiel}>Spiel starten</button>
          <p className='welcome1'>
            In dem "Spiel Pizza Toni" musst du verschiedene Pizzen belegen.<br />
            Viel Spaß!
          </p>
        </div>
      )}
    </div>
  );
};

export default App;
