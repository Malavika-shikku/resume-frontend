
import './App.css'
import Header from "./components/Header"
import Footer from "./components/Footer"
import {Route,Routes} from 'react-router-dom'
import ResumeGenerator from "./pages/ResumeGenerator"
import Form from "./components/Form"
import History from "./pages/History"
import PageNotFound from "./pages/PageNotFound"
import Landing from "./pages/Landing"

function App() {
  

  return (
    <>
       <Header/>
       <Routes>
          <Route path='/' element={<Landing/>}></Route>
          <Route path='/resumeGenerator' element={<ResumeGenerator/>}></Route>
          <Route path='/form' element={<Form/>}></Route>
          <Route path='/history' element={<History/>}></Route>
          <Route path='/PageNotFound' element={<PageNotFound/>}></Route>      
        </Routes>
       <Footer/>
    </>
  )
}

export default App
