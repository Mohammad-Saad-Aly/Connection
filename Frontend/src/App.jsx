import { useEffect } from 'react'
import './App.css'

function App() {

  async function getData() {
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api`)
      const data = await res.json()
      console.log(data);
    } catch (err) {
      console.error(err.message);
      
    }
  }
  useEffect(() =>{
    getData()
  },[])
  return (
    <h1>Hello</h1>
  )
}

export default App
