import {Routes, Route} from 'react-router-dom';
import Login from "../pages/Login";
import Home from "../pages/Home";
import Dashboard from '../pages/Dashboard';

function AppRoutes() {
  return ( 
    <Routes>
      <Route path = '/api/auth/login' element = {<Login/>} />
      <Route path = '/api/data/login' element = {<Dashboard/>} />
      <Route path = '/' element = {<Home/>} />

    </Routes>
  )
}

export default AppRoutes;