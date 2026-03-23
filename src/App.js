import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
// import BMW from "./components/BMW";
// import Lexus from "./components/Lexus";
// import Audi from "./components/Audi";
// import Jaguar from "./components/Jaguar";
import { lazy, Suspense} from "react";


const BMW = lazy(() => import("./components/BMW"));
const Audi = lazy(() => import("./components/Audi"));
const Jaguar = lazy(() => import("./components/Jaguar"));
const Lexus = lazy(() => import("./components/Lexus"));
function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <Suspense>
     <Routes>
     <Route path="/BMW" element={<BMW/>}/>
     <Route path="/Lexus" element={<Lexus/>}/>
     <Route path="/Audi" element={<Audi/>}/>
     <Route path="/Jaguar" element={<Jaguar/>}/>
     </Routes>
     </Suspense>


     <ul style={{display: 'flex', justifyContent: 'space-around', listStyle: 'none'}}>
      <li style={{border: '3px solid black', backgroundColor: 'blue'}}> <Link to='/BMW'>pega BMW</Link></li>
      <li style={{border: '3px solid black', backgroundColor: 'green'}}> <Link to='/Audi'>pega Audi</Link></li>
      <li style={{border: '3px solid black', backgroundColor: 'Yellow'}}> <Link to='/Jaguar'>pega Jaguar</Link></li>
      <li style={{border: '3px solid black', backgroundColor: 'red'}}> <Link to='/Lexus'>pega Lexus</Link></li>
     </ul>
    </div>
    </BrowserRouter>

     
  );
}

export default App;
