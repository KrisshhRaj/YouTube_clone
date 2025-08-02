import React, { useEffect, useState } from 'react'
import './Recommended.css'
import { value_converter } from '../../data'
import { Link } from 'react-router-dom';

const Recommended = ({categoryId}) => {

 const [apiData,setApiData]= useState([]);

const fetchData = async () =>{
  const API_KEY = 'AIzaSyDY1UAWsL19Iqcn03vAhPpGSsxT824UtSk';
  const relatedVideo_url=`https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=11&regionCode=US&videoCategoryId=${categoryId}&key=${API_KEY}`;
   await fetch(relatedVideo_url).then(res=>res.json()).then(data => setApiData(data.items));

    try{
      const response = await fetch(relatedVideo_url);
      const data = await response.json();
      setApiData(data.items || []);

    }
    catch(error){
      console.error('Failed to fetch recommended videos:', error);
    }
  };

useEffect(()=>{
   fetchData();
},[categoryId]);

  return (
    <div className='recommended'>
      {apiData.map((item,index)=>{
         return(
          <Link to = {`/video/${item.snippet.categoryId}/${item.id}`}key={index} className="side-video-list">
          <img src={item.snippet.thumbnails.medium.url} alt="" />
          <div className="vid-info">
              <h4>{item.snippet.title}</h4>
              <p>{item.snippet.channelTitle}</p>
              <p>{value_converter(item.statistics.viewCount)}</p>
          </div>
        </Link>
         )
      })}
     
      
    </div>
  )
}

export default Recommended
