import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import HomePage from "../pages/HomePage";
import ErrorPage from "../components/ErrorPage";
import BookDetails from "../pages/BookDetails";
import ListedBooks from "../pages/ListedBooks";
import Chart from "../pages/Chart";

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
        path: "listed-books",
        element: <ListedBooks />,
      },
      { path: "pages-of-read", element: <Chart /> },
    ],
    errorElement: <ErrorPage />,
  },
]);
