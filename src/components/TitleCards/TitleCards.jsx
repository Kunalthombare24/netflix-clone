import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cardsData from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom';


const TitleCards = ({title, category}) => {

const cardRef = useRef();
const [apiData, setApiData] = useState([]);

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiOWQ2MDE2ZjRhMzkxOWU1MmNmMjJmYjZjMTY0NDE5NyIsIm5iZiI6MTc2NDA4OTE3NS4zNDYsInN1YiI6IjY5MjVkZDU3M2ZkODdhZTFhM2Q5YzYzNCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.4Ri9YtDbzTS8OIbYcZilENhwKTH_ucNugyLzDApiIt0'
  }
};


const handleWheel = (event) => {
  event.preventDefault()
  cardRef.current.scrollLeft += event.deltaY;
}

useEffect(() => {
  fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

  cardRef.current.addEventListener("wheel", handleWheel)
}, [])

  return (
    <div className='titlecards'>
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardRef}>
        {apiData.map((cards, index) => {
          return <Link to={`/player/${cards.id}`} className='card' key={index}>
            <img src={`https://image.tmdb.org/t/p/w500/` + cards.backdrop_path} alt="" />
            <p>{cards.original_title}</p>
          </Link>
          //start from here
        })}
      </div>
    </div>
  )
}

export default TitleCards

