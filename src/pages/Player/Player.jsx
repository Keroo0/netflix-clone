import React, {useEffect} from 'react'
import './Player.css'
import back from '../../assets/back_arrow_icon.png'
import { useParams, useNavigate} from 'react-router-dom'

const Player = () => {

    const { id } = useParams(); 

  const [apiData, setApiData] = React.useState({
    name: '',
    key: '',
    type: '',
    published_at: ''
  });

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZTI4ZWQ5Y2NmNTFkNzhlOGU2OWZhZjE1YWM2MjNhOCIsIm5iZiI6MTc1NTY3MjI0Mi44NTIsInN1YiI6IjY4YTU2ZWIyNTdmY2EyOGFkZmZkMjRhMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.I9_xCMu9a2ou9Y5KLtvVWbBGeuIaAnOIFtycIpYuKxc'
  }
};


  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results[0]))
    .catch(err => console.error(err));

  }, [])

  const navigate=useNavigate();

  return (
    <div className='player'>
      <img src={back} alt="" onClick={()=>{navigate(-1)}}/>
      <iframe src={`https://www.youtube.com/embed/${apiData.key}`} frameborder="0" width='90%' height='90%' title='Trailer' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
      
    </div>
  )
}

export default Player
