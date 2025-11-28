import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import './App.css';
import Log from './component/Log';
import Profile from './component/Profile';
import Reg from './component/Reg';
function App() {
  return (
    <BrowserRouter>
<Routes>
<Route path="/" element={<Log/>}/>

<Route path="/Authentication-page" element={<Log />} />
<Route path="/reg" element={<Reg/>} />
<Route path="/profile" element={<Profile/>} />



</Routes>
<ToastContainer/>
</BrowserRouter>
  );
}

export default App;
