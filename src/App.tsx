import {Route, Routes} from "react-router-dom"
import { LandingPage } from "./pages/Landing";
function App() {
  return(
    
    <Routes> 
      <Route path="/" element={<LandingPage/>}/>
      <Route path="/features" element={<div>features</div>}/>
      <Route path="/prices" element={<div>prices</div>}/>
      <Route path="/contact" element={<div>contact</div>}/>
      <Route path="/login" element={<div>login</div>}/>
      <Route path="/signup" element={<div>signup</div>}/>
    </Routes>
  )
}

export default App;
