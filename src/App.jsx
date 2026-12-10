import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./pages/Homepage";
import ContentPage from "./pages/ContentPage";
import FrontOffice from "./components/layouts/FrontOffice";
import ErrorPage from "./pages/ErrorPage";
import CoursesList from "./pages/CoursesList";
import CourseDetail from "./pages/CourseDetail";
import RickMorty from "./pages/RickyMorty";
import Holidays from "./pages/Holidays";
import Signup from "./pages/auth/Signup";

const routes = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    element: <FrontOffice />,
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/content", element: <ContentPage /> },
      { path: "/courses", element: <CoursesList /> },
      { path: "/course-detail/:name", element: <CourseDetail /> },
      { path: "/rickAndMorty", element: <RickMorty /> },
      { path: "/Holidays", element: <Holidays /> },
      { path: "/registo", element: <Signup /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;
