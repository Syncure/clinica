import React, { useState } from "react";
// import { Carousel } from "antd";
import { Carousel } from "react-responsive-carousel";
import ReactPlayer from "react-player";

const PublicacionesUI = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const [isMuted, setMuted] = useState(true);
  const [position, setPosition] = useState(0);
  const handleAfterChange = (current) => {
    setMuted(!isMuted);
    setPosition(current);
  };
  const clickDetected = () => {
    setMuted(!isMuted);
  };
  return (
    <div>
      <button
      onClick={clickDetected}
      >

      
      <Carousel
        onChange={(current) => handleAfterChange(current)}
        showThumbs={false}
        infiniteLoop={true}
        animationHandler="fade"
        swipeAnimationHandler={true}
        swipeable={true}
      >
        <div className="flex mx-auto px-auto cursor-pointer z-50">
          <ReactPlayer
          className="z-50"
            // url="https://res.cloudinary.com/drdejidls/video/upload/v1667411161/Videos/blanqueamiento_io23sr.mp4"
            url="https://res.cloudinary.com/drdejidls/video/upload/v1667411156/Videos/se%C3%B1ales_mh0fvk.mp4"
            width="100%"
            controls={false}
            volume={0.3}
            loop={true}
            pip={true}
            onReady={() => setReady(true)}
            height="100%"
            muted={isMuted}
            playing={isPlaying && ready && position === 0}
        
          >
          

          </ReactPlayer>
        </div>
        <div>
          <ReactPlayer
            // url="https://res.cloudinary.com/drdejidls/video/upload/v1667411156/Videos/se%C3%B1ales_mh0fvk.mp4"
            url="https://res.cloudinary.com/drdejidls/video/upload/v1667411161/Videos/blanqueamiento_io23sr.mp4"
            width="100%"
            loop={true}
            height="100%"
            muted={isMuted}
            controls={false}
            playing={isPlaying && ready && position === 1}
          />
        </div>
        <div>
          <ReactPlayer
            url="https://res.cloudinary.com/drdejidls/video/upload/v1667411152/Videos/tips_eissko.mp4"
            width="100%"
            loop={true}
            height="100%"
            muted={isMuted}
            controls={false}
            playing={isPlaying && ready && position === 2}
          />
        </div>
        <div>
          <ReactPlayer
            url="https://res.cloudinary.com/drdejidls/video/upload/v1667411149/Videos/ortodoncia_dmccam.mp4"
            width="100%"
            loop={true}
            height="100%"
            muted={isMuted}
            controls={false}
            playing={isPlaying && ready && position === 3}
          />
        </div>
        <div>
          <ReactPlayer
            url="https://res.cloudinary.com/drdejidls/video/upload/v1667411149/Videos/redes_mz3ntj.mp4"
            width="100%"
            loop={true}
            height="100%"
            muted={isMuted}
            controls={false}
            playing={isPlaying && ready && position === 4}
          />
        </div>
      </Carousel>
        </button>
      </div>
  );
};

export default PublicacionesUI;
