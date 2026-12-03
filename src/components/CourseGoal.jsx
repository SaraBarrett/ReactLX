import './CourseGoal.css';
import ButtonComponent from './ButtonComponent';

export default function CourseGoal({ title = 'Software Engineering', description }) {

    function handleClick(message) {
        alert(message);
    }




    return (
    <div className="course-goal">
        <h2>{title}</h2>
        <p>{description}</p>
        <menu>
            <ButtonComponent functionForClick={() =>handleClick('css')}> CSS </ButtonComponent>
            <ButtonComponent functionForClick={() =>handleClick('js')}> JS </ButtonComponent>
        </menu>
    </div>
);
}