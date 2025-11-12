
import { Route, Routes, } from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import AddContact from './Pages/AddContact'
import Contact from './Pages/Contact'



function App() {
  

  return (
    <>
      <Header/>
      <Routes>
        <Route path="/" element={<Contact/>}/>
         <Route path="/" element={<Header/>}/>
      <Route path="/add" element={<AddContact/>}/>
      </Routes>
     
    </>
  )
}

export default App
