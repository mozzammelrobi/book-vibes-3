import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import HomePage from "../pages/HomePage";
import ErrorPage from "../components/ErrorPage";
import BookDetails from "../pages/BookDetails";
import ListedBooks from "../pages/ListedBooks";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: HomePage },
      {
        path: "book-details/:ID",
        element: <BookDetails />,
        loader: async () => await fetch("/booksData.json"),
      },
      {
        path:'listed-books',
        element:<ListedBooks />

      }
    ],
    errorElement: <ErrorPage />,
  },
]);
