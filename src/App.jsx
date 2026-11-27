import { useState } from 'react'
import './App.css'
import Carte from './Carte'
import Bienvenue from './Bienvenue'
import Profil from './Profil'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <Bienvenue />
      <Carte /> */}
      <Profil />
    </>
  )
}

export default App
