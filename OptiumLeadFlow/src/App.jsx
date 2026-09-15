import DashBoard from "./pages/DashBoard.jsx";
import Leads from "./pages/Leads.jsx";
import Pipeline from "./pages/Pipeline.jsx";
import Analytics from "./pages/Analytics.jsx";
import { BrowserRouter, Routes, Route} from "react-router-dom";
import Applayout from "./layouts/AppLayout.jsx";

function App() {
  return (
    <div>
      <h1>Optium Lead Flow</h1>

      <BrowserRouter>

        <Routes>
         <Route path="/" element={<Applayout />}>
         <Route index element={<DashBoard />} />
         <Route path="leads" element={<Leads />} />
         <Route path="pipeline" element={<Pipeline />} />
         <Route path="analytics" element={<Analytics />} />
         </Route> 

        </Routes>
         
      </BrowserRouter>
     
    </div>
  );
}

export default App;
