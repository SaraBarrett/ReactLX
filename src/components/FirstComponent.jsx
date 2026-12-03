import ButtonComponent from "./ButtonComponent.jsx";

// primeiro componente
export default function FirstComponent() {
  return (
    <>
      <p>Primeiro componente de React!</p>
      
      <ButtonComponent functionForClick={() => alert('Registar clicked!')}> Registar </ButtonComponent>
    </>
  );
}