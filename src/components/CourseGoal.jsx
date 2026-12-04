import "./CourseGoal.css";
import ButtonComponent from "./ButtonComponent";
import { useState } from "react";
import { EXAMPLES } from "../data/coreConcepts";

export default function CourseGoal({
  title = "Software Engineering",
  description,
}) {
  //HOOKS DO REACT: USESTATE
  const [myCourse, setMyCourse] = useState();

  function handleClick(message) {
    setMyCourse(message);
  }

  return (
    <div className="course-goal">
      <h2>{title}</h2>
      <p>{description}</p>
      <menu>
        <ButtonComponent functionForClick={() => handleClick("jsx")}>
          JSX
        </ButtonComponent>
        <ButtonComponent functionForClick={() => handleClick("props")}>
          Props
        </ButtonComponent>
        <ButtonComponent functionForClick={() => handleClick("state")}>
          State
        </ButtonComponent>
      </menu>
      <div>
        {!myCourse ? (
          <p>Selecciona uma opção:</p>
        ) : (
          <div>
            <p>{EXAMPLES[myCourse].title}</p>
            <p>{EXAMPLES[myCourse].description}</p>
            <p>{EXAMPLES[myCourse].code}</p>
          </div>
        )}
      </div>
    </div>
  );
}
