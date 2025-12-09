import React, { useEffect } from 'react'
import './Player.css'
import baackArrow from '../../assets/back_arrow_icon.png'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {

  const {id} = useParams()
  const navigate = useNavigate()

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    type: "",
    published_at: ""
  })

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiOWQ2MDE2ZjRhMzkxOWU1MmNmMjJmYjZjMTY0NDE5NyIsIm5iZiI6MTc2NDA4OTE3NS4zNDYsInN1YiI6IjY5MjVkZDU3M2ZkODdhZTFhM2Q5YzYzNCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.4Ri9YtDbzTS8OIbYcZilENhwKTH_ucNugyLzDApiIt0'
  }
};

useEffect(() => {
 fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
}, [])

//start here

  return (
    <div className='player'>
      <img src={baackArrow} alt="backarrow" onClick={() => {navigate(-2)}} />
      <iframe src={`https://www.youtube.com/embed/${apiData.key}`} frameBorder="0" width="90%" height="90%" title='trailer' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>  
    </div>
  )
}

export default Player

