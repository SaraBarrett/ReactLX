import Places from "../components/places/Places";
import { useState, useEffect } from "react";
import { updatePlaces } from "../http";

export default function Holidays() {
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [userPlaces, setUserPlaces] = useState([]);

  //carregamento dos lugares disponíveis
  useEffect(() => {
    fetch("http://localhost:3000/places")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Erro HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((resData) => {
        setAvailablePlaces(resData.places);
      })
      .catch((err) => {
        console.warning(err.message);
      });
  }, []);

  //carrega os dados que o user escolheu da api
  useEffect(() => {
    fetch("http://localhost:3000/user-places")
      .then((response) => response.json())
      .then((resData) => {
        setUserPlaces(resData.places);
      });
  }, []);

  function updateVisualUserPlaces(selectedPlace) {
    //actualizar dados visualmente de acordo com o que o user seleccionou
    const prevPlaces = userPlaces || [];

    if (prevPlaces.some((place) => place.id === selectedPlace.id)) {
      return;
    }

    const updatedPlaces = [selectedPlace, ...prevPlaces];

    setUserPlaces(updatedPlaces);

    //actualizar dados no servidor, para que quando eu faça refresh ele carregue os dados 'guardados'
    updatePlaces(updatedPlaces);
  }

  //função que remove o lugar
  function removePlace(placeToDelete) {
    // O filter() percorre o array e devolve uma lista nova APENAS com os lugares cujo 'id' seja diferente do lugar em que acabaste de clicar.
    const updatedPlaces = userPlaces.filter(
      (place) => place.id !== placeToDelete.id,
    ); 

    setUserPlaces(updatedPlaces); //Atualiza o para remover a imagem imediatamente visualmente
    updatePlaces(updatedPlaces);// Manda a lista atualizada para a API
  }

  return (
    <div>
      <h6>Vamos de férias</h6>
      <Places
        title="Lugares Escolhidos"
        fallbackText="Ainda não existem lugares escolhidos pelo user"
        places={userPlaces}
        onSelectPlace={removePlace}
      />

      <Places
        places={availablePlaces}
        title="Lugares Disponíveis para visitar"
        fallbackText="Não existem lugares disponíveis"
        onSelectPlace={updateVisualUserPlaces}
      />
    </div>
  );
}
