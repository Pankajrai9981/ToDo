import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter,RouterProvider} from 'react-router-dom';
import List from './components/List.jsx';
import SignUp from './components/SignUp.jsx';
import Login from './components/Login.jsx';
import UpdateTask from './components/UpdateTask.jsx'
import Addtask from './components/Addtask.jsx';
import Protected from './components/Protected.jsx';

const router=createBrowserRouter([
  {   path:'/',
    element:<App/>,
    children:[
      {path:'',element:<Protected><List/></Protected>},
      {path:'add',element:<Protected><Addtask/></Protected>},
      {path:'signup',element:<SignUp/>},
      {path:'login',element:<Login/>},
      {path:'update/:id',element:<UpdateTask/>}
    ]
  }
])


createRoot(document.getElementById('root')).render(<RouterProvider router={router} />
)
