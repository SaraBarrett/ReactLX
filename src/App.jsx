import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

import MainGoal from "./components/MainGoal";
import Card from "./components/Card";
import { goals, userData, cGoalsData } from "./data/ourData";
import CourseGoal from "./components/CourseGoal";
import FirstComponent from "./components/FirstComponent";
import Login from "./components/auth/Login";
import Discount from "./components/Discount";
import Delete from "./components/Delete";
import CardBox from "./components/cards/CardBox";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./pages/Homepage";
import ContentPage from "./pages/ContentPage";
import FrontOffice from "./components/layouts/FrontOffice";
import ErrorPage from "./pages/ErrorPage";
import CoursesList from "./pages/CoursesList";
import CourseDetail from "./pages/CourseDetail";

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
    ],
  },
]);

function App() {
  const [count, setCount] = useState(0);

  return <RouterProvider router={routes} />;

  // return (
  //   <>
  //     <CardBox/>
  //     <Delete />
  //     <Discount />
  //     <Login />
  //     <FirstComponent />
  //     <CourseGoal {...cGoalsData} />

  //     <MainGoal goal={goals[0]} />
  //     <MainGoal goal={goals[1]} />
  //     <MainGoal goal={goals[2]} />

  //     <section id="center">
  //       <div className="hero">
  //         <img src={heroImg} className="base" width="170" height="179" alt="" />
  //         <img src={reactLogo} className="framework" alt="React logo" />
  //         <img src={viteLogo} className="vite" alt="Vite logo" />
  //       </div>
  //       <div>
  //         <h1>Vamos começar React em SD</h1>
  //         <p>
  //           Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
  //         </p>
  //       </div>
  //       <button
  //         type="button"
  //         className="counter"
  //         onClick={() => setCount((prev) => prev + 1)}
  //       >
  //         Count is {count}
  //       </button>
  //     </section>

  //     <div className="ticks"></div>

  //     <section id="next-steps">
  //       <Card {...userData} age={40} />
  //       <Card firstName="Bruno" title="Coordenador" />
  //       <Card firstName="António" title="Formador" />
  //     </section>

  //     <div className="ticks"></div>
  //     <section id="spacer"></section>
  //   </>
  // );
}

export default App;
