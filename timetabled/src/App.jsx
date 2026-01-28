import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Calendar from './components/Calendar'

import './App.css';

const App = () => {

  return (
    <div className="App">
      <h1>Itenerary for one week in New York! 🏙️ </h1>
      <h2>Welcome to New York, Jennifer!  Check out this calender to get to know the city and see all the sights during your stay.</h2>
      <h3> This project was made by Brian Ribeiro, Z23638146</h3>
      <Calendar />
    </div>
  )
}

export default App