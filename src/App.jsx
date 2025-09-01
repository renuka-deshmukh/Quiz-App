import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './components/Home'
import Navbar from './components/Navbar'
import { BrowserRouter, Route , Routes} from 'react-router-dom'
import Result from './components/Result'
import Quiz from './components/Quiz'

function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar />
    <Routes>
    <Route path='/' element={<Home />}></Route>
    <Route path='quiz' element={<Quiz />}></Route>
    <Route path='result' element={<Result />}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
