import logo from './logo.svg';
import './App.css';

import React from "react";

import CounterAuto from "./components/CounterAuto";
import SearchUsers from "./components/SearchUsers";
import ToggleUsers from "./components/ToggleUsers";
import RandomQuote from "./components/RandomQuote";

function App() {

  return (

    <div style={{padding:"20px"}}>

      <h1>React Mini Projects</h1>

      <CounterAuto/>

      <hr/>

      <SearchUsers/>

      <hr/>

      <ToggleUsers/>

      <hr/>

      <RandomQuote/>

    </div>

  );

}

export default App;