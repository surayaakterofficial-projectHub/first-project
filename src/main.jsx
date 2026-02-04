

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'




import { RouterProvider } from 'react-router-dom'
import Routteer from './Routes/Routteer.jsx'
import Authprovider from './Provider/Authprovider.jsx'
import { Helmet, HelmetProvider } from 'react-helmet-async'

createRoot(document.getElementById('root')).render(
  <StrictMode>
<HelmetProvider>  

<Authprovider>

<RouterProvider router={Routteer} ></RouterProvider>
    </Authprovider>
   
</HelmetProvider>
    
  </StrictMode>,
)
