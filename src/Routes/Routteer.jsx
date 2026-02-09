

import { createHashRouter } from "react-router-dom"; // HashRouter for GitHub Pages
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

// ✅ Import JSON directly from public folder
// Move Books.json into 'public/Books.json'
const fetchBooks = async () => {
  const res = await fetch(`${import.meta.env.BASE_URL}Books.json`);
  if (!res.ok) throw new Error("Books.json not found");
  const data = await res.json();
  return data.books;
};

const Routteer = createHashRouter([
  {
    path: "/",
    element: (
      <PrivetRoute>
        <Mainitems />
      </PrivetRoute>
    ),
    children: [
      {
        index: true,
        element: <HomeCard />,
        loader: fetchBooks,
      },
    ],
  },

  {
    path: "/book/:id",
    element: <DetailsLayout />,
    children: [
      {
        index: true,
        element: <BookDetails />,
        loader: async ({ params }) => {
          const books = await fetchBooks();
          return books.find(b => b.id === parseInt(params.id));
        },
      },
    ],
  },

  {
    path: "books",
    element: <BBoks />,
    loader: fetchBooks,
  },

  {
    path: "/books/:id",
    element: <Details />,
    loader: async ({ params }) => {
      const books = await fetchBooks();
      return books.find(bo => bo.id === parseInt(params.id));
    },
  },

  {
    path: "/dashboard",
    element: <Dashboard />,
  },

  {
    path: "/Purchased",
    element: <Purchased />,
  },

  {
    path: "login",
    element: <Login />,
  },

  {
    path: "/register",
    element: <Signup />,
  },
]);

export default Routteer;
