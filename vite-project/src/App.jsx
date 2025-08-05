import './App.css'
import Home from './Pages/Home'
import About from './Pages/About'
import { Route, Routes } from 'react-router'
import Error from './Pages/Error'
import Layouts from './Layouts/Layouts'


function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Layouts></Layouts>} >
          <Route index element={<Home></Home>} />
          <Route path="about" element={<About></About>} />
          <Route path='*' element={<Error></Error>} />
        </Route>
      </Routes>
    </>
  )
}

export default App
