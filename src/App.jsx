import { useState } from 'react'
import { createContext } from "react";
import './App.css'
import SideBar from './components/SideBar'
import Stickywall from './components/Stickywall'
import CompletPage from './components/CompletPage';
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import Profile from './Profile';
import Upcomming from './Upcomming';

const mycontext=createContext();



function App() {
  const router=createBrowserRouter([
    {
      path:'/',
      element:<>
                <SideBar/>
                <Profile/>
      </>
    },
    {
      path:'/stickywall',
      element:<>
                <SideBar/>
                <Stickywall/>
              </>
    },
    {
      path:'/completpage',
      element:<>
                <SideBar/>
                <CompletPage/>
              </>
    },
    {
      path:'/upcomming',
      element:<>
                <SideBar/>
                <Upcomming/>
              </>
    }
  ])
  const [array, setarray] = useState([]);
  const [compData, setcompData] = useState([])
  const [noteCount, setnoteCount] = useState(array.length)
  const [compCount, setcompCount] = useState(compData.length)
  return (
    <>
    <mycontext.Provider value={{array,setarray,noteCount,setnoteCount,compData,setcompData,compCount,setcompCount}}>
    <div className="container">
      <RouterProvider router={router}/>
      {/* <SideBar/>
      <CompletPage/>
      <Stickywall/> */}
    </div>
    </mycontext.Provider>
    </>
  )
}

export default App
export {mycontext}
