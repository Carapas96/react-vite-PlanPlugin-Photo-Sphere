import {useState} from "react";
import CesiumMap from "./components/CesiumMap";
import Viewer360 from "./components/Viewer360";
import TestPlanPlugin from "./components/TestPlanPlugin.jsx";

function App() {
    //const [selectedImage,setSelectedImage]=useState(null);

  return (
    <div>
      <h1></h1>
        <TestPlanPlugin/>
    </div>
  );
}
export default App;
