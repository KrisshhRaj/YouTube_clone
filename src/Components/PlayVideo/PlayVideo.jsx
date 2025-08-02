import React, { useEffect, useState } from 'react'
import './PlayVideo.css'
import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/jack.png'
import user_profile from '../../assets/user_profile.jpg'
import { API_KEY, value_converter } from '../../data'
import moment from 'moment'
import { useParams } from 'react-router-dom'

const PlayVideo = () => {

  const {videoId} = useParams();

const[apiData,setApiData] = useState(null);
const[channelData,setChannelData] = useState(null);
const[commentData,setCommentData] = useState([]);



    const fetchVideoData = async () =>{
        const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`
        await fetch(videoDetails_url).then(res=>res.json()).then(data => setApiData(data.items[0]));
    }    

    const fetchOtherData = async () =>{
        const channelData_url = ` https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${API_KEY}`;
        await fetch(channelData_url).then(res=>res.json()).then(data => setChannelData(data.items[0]));


        
    }
  
    
useEffect(() => {
  fetchVideoData();
},[videoId])

useEffect(() =>{
  fetchOtherData();
},[apiData])



  return (
    <div className='play-video'>
       
       <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}   frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
       <h3>{apiData?apiData.snippet.title:"Title here"}</h3>
       <div className="play-video-info">
        <p>{apiData?value_converter(apiData.statistics.viewCount):"16K"} &bull; {apiData?moment(apiData.snippet.publishedAt).fromNow():""}</p>
        <div>
           <span><img src={like} alt="" />{apiData?value_converter(apiData.statistics.likeCount):155}</span>
           <span><img src={dislike} alt="" />2</span>
           <span><img src={share} alt="" />Share</span>
           <span><img src={save} alt="" />Save</span>
        </div>
       </div>
       <hr />
       <div className="publisher">
        <img src={channelData?channelData.snippet.thumbnails.default.url:""} alt="" />
        <div>
            <p>{apiData?apiData.snippet.channelTitle:""}</p>
            <span>{channelData?value_converter(channelData.statistics.subscriberCount):"1M"}</span>
        </div>
        <button>Subscribe</button>
       </div>
       <div className="vid-description">
        <p>{apiData?apiData.snippet.description.slice(0,250):"Description "}</p>
       
        <hr />
        <h4>{apiData?value_converter(apiData.statistics.commentCount):102}</h4>

      
            <div className="comment">
            <img src={user_profile} alt="" />
            <div>
                <h3>Krish <span>1 day ago</span></h3>
                <p> Came for the thumbnail, stayed for the content. </p>
                <div className="comment-action">
                    <img src={like} alt="" />
                    <span>244</span>
                    <img src={dislike} alt="" />
                    <span>12</span>
                </div>
            </div>
        </div>
         


        <div className="comment">
            <img src={user_profile} alt="" />
            <div>
                <h3>James <span>2 day ago</span></h3>
                <p> The algorithm did its job well today.. </p>
                <div className="comment-action">
                    <img src={like} alt="" />
                    <span>14</span>
                    <img src={dislike} alt="" />
                    <span></span>
                </div>
            </div>
        </div>



        <div className="comment">
            <img src={user_profile} alt="" />
            <div>
                <h3>Mason <span>2day ago</span></h3>
                <p> YouTube really said, ‘You need to see this.’ And they were right. </p>
                <div className="comment-action">
                    <img src={like} alt="" />
                    <span>444</span>
                    <img src={dislike} alt="" />
                    <span>152</span>
                </div>
            </div>
        </div>








        <div className="comment">
            <img src={user_profile} alt="" />
            <div>
                <h3>Zayden <span>3 day ago</span></h3>
                <p>One of those videos you didn’t know you needed. </p>
                <div className="comment-action">
                    <img src={like} alt="" />
                    <span>34</span>
                    <img src={dislike} alt="" />
                    <span>2</span>
                </div>
            </div>
        </div>










        <div className="comment">
            <img src={user_profile} alt="" />
            <div>
                <h3>Nova<span>1 day ago</span></h3>
                <p> The comment section never disappoints. </p>
                <div className="comment-action">
                    <img src={like} alt="" />
                    <span>244</span>
                    <img src={dislike} alt="" />
                    <span>12</span>
                </div>
            </div>
        </div>






        <div className="comment">
            <img src={user_profile} alt="" />
            <div>
                <h3>Morgan <span>5 day ago</span></h3>
                <p> Anyone else rewatching this for the 100th time? </p>
                <div className="comment-action">
                    <img src={like} alt="" />
                    <span>74</span>
                    <img src={dislike} alt="" />
                    <span>1</span>
                </div>
            </div>
        </div>

        
  
        
       </div>
    </div>
  )
}

export default PlayVideo
