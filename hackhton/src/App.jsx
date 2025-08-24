import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import SignUpPage from "./SinUpPage.jsx";
import Login from "./Login.jsx";
import HelperDashboard from "./Pages/HelperDashboard.jsx";
import History from "./Pages/History.jsx";
import HelperProfile from "./Pages/HelperProfile.jsx";

import NotFound from "./Pages/NotFound.jsx"
import AddFood from "./Pages/AddFood.jsx";
import NgoDashboard from "./Pages/NgoDashboard.jsx";

function App(){
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HelperDashboard/>}></Route>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path ="/history" element ={<History/>}/>
        <Route path ="/add-food" element ={<AddFood/>}/>
        <Route path ="/helper-dashboard" element={<HelperDashboard/>}></Route>
        <Route path ="/profile" element ={<HelperProfile/>}></Route>
        <Route path ="/ngo-dashboard" element ={<NgoDashboard/>}/>
        

        <Route path="*" element={<NotFound />} />

        
      </Routes>
    </Router>
  );
}

export default App;



