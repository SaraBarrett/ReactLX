import reactLogo from '../assets/react.svg'
import heroImg from '../assets/hero.png'
import viteLogo from '../assets/vite.svg'
import { useState } from "react";
import CardBox from '../components/cards/CardBox';
import Delete from '../components/Delete';
import Discount from '../components/Discount';
import Login from '../components/auth/Login';
import FirstComponent from '../components/FirstComponent';
import CourseGoal from '../components/CourseGoal';
import MainGoal from '../components/MainGoal';
import Card from '../components/Card';
import {cGoalsData, goals, userData} from '../data/ourData'


export default function ContentPage() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h6>Conteúdos</h6>
      <CardBox />
      <Delete />
      <Discount />
      <Login />
      <FirstComponent />
      <CourseGoal {...cGoalsData} />

      <MainGoal goal={goals[0]} />
      <MainGoal goal={goals[1]} />
      <MainGoal goal={goals[2]} />

      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Vamos começar React em SD</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((prev) => prev + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <Card {...userData} age={40} />
        <Card firstName="Bruno" title="Coordenador" />
        <Card firstName="António" title="Formador" />
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </div>
  );
}
