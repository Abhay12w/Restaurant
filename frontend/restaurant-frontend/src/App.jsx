import "./App.css" 
import React from 'react' 
 import {BrowserRouter,Routes,Route} from 'react-router-dom'
 import {Toaster} from "react-hot-toast";
import Homepage from "./Pages/Homepage";
import Success from "./Pages/Success";
import NotFound from "./Pages/NotFound";

const App = () => {
  return ( <BrowserRouter>
      <Routes>
        <Route path = "/" element={<Homepage/>}/>
        <Route path = "/success" element={<Success/>}/>
        <Route path = "*" element={<NotFound/>}/>
      </Routes>
      <Toaster/>
    </BrowserRouter>
  )
}

export default App
