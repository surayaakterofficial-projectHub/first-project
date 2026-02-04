

import { createBrowserRouter } from "react-router-dom";
import Mainitems from "../MainItem/Mainitems";
import HomeCard from "../FirstItems/HomeCard";
import BookDetails from "../FirstItems/Bookdetails";
import DetailsLayout from "../FirstItems/DetailsLayout";
import BBoks from "../Books/BBoks";
import Details from "../Books/Details";
import Dashboard from "../Dashboad/Dashboard";
import Purchased from "../MoneyItems/Purchased";

import Login from "../Authentication/Login";
import Signup from "../Authentication/Signup";
import PrivetRoute from "../Privet/PrivetRoute";


const Routteer = createBrowserRouter([
  // 🏠 Home → Banner + Navbar + Footer
  {
    path: "/",
    element: <PrivetRoute>
 <Mainitems />
    </PrivetRoute>,

    children: [
      {
        index: true,
        element: <HomeCard />,
        loader: () =>
          fetch("/Books.json")
            .then(res => res.json())
            .then(data => data.books),
      },
    ], 
    
  },



  // 📘 BookDetails → Navbar + Footer only
  {
    path: "/book/:id",
    element: <DetailsLayout />,
    children: [
      {
        index: true,
        element: <BookDetails />,
        loader: async ({ params }) => {
          const res = await fetch("/Books.json");
          const data = await res.json();
          return data.books.find(
            b => b.id === parseInt(params.id)
          );
        },

      },
    ],
  },








  {
path: 'books',
element:<BBoks></BBoks>,
loader:()=>fetch('/Books.json')  
.then(res => res.json())
.then(data => data.books),


},

{
path: '/ooks/:id',
element:<Details></Details>,
 loader: async ({ params }) => {
          const res = await fetch("/Books.json");
          const data = await res.json();
          return data.books.find(
            bo => bo.id === parseInt(params.id)
          );
      

}},


{
path:'/dashboard',
element:<Dashboard></Dashboard>,
},

{
  path:'/Purchased',
  element:<Purchased></Purchased>
}
,
/* {
  path:'auth',
  element:<AuthLayout></AuthLayout>,
}, */
    {
      path:'login',
      element:<Login></Login>,
    },
 {
  path:'/register',
  element:<Signup></Signup>
 },

]);

export default Routteer;
