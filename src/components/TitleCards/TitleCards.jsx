import React, { useEffect, useRef, useState } from "react";
import "./TitleCards.css";
import cards_data from "../../assets/cards/Cards_data";

const TitleCards = ({ title, category }) => {
  //const [apiData, setApiData] = useState([]);

  const cardsRef = useRef();

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NDVjYTMxNmE1MDg1OTUxYWFiMjY5NzgxOGQ3MDhjNCIsIm5iZiI6MTc2MjMzMTI4Ny43MSwic3ViIjoiNjkwYjBhOTdhMzk4NDc2NTc0NzhhMTQ3Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.T3MnZ4F-PGlSRa9Gemd_9EzoU9zi-zNWwHvnKI2RU6E",
    },
  };

  // const handlewheel = (event) => {
  //   event.preventDefault();
  //   cardsRef.current.scrollLeft += event.deltaY;
  // };

  useEffect(() => {
    console.log('abcd');
    fetch(
      "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
      options
    )
      .then((response) => response.json())
      .then((response) => {
        console.log(response);
        //setApiData(response.results)
      })
      .catch((err) => console.error(err));

    //cardsRef.current.addEventListener("wheel", handlewheel);
  }, []);

  return (
    <div className="titlecards">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {cards_data.map((card, index) => {
          return (
            <div className="card" key={index}>
              <img
                // src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path}
                src={ card.backdrop_path}
                alt=""
              />
              <p>{card.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TitleCards;
