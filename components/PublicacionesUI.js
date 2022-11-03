import React, { useState } from "react";
import { Carousel } from "antd";
import ReactPlayer from "react-player";

const PublicacionesUI = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setMuted] = useState(true);
const [position, setPosition] = useState(0);
const handleAfterChange = (current) => {
    setPosition(current);
};
  return (
    <Carousel
    effect="fade"
        dotPosition="left"
        afterChange={current => handleAfterChange(current)}
>
      <div className="flex mx-auto px-auto h-screen" >
        <button
            className="flex mx-auto px-auto "
            onClick={() => setMuted(!isMuted)}
        >
          <ReactPlayer
            url="https://res.cloudinary.com/drdejidls/video/upload/v1667411161/Videos/blanqueamiento_io23sr.mp4"
            width="100%"
            loop={true}
            height="100vh"
            muted={isMuted}
            controls={false}
            playing={isPlaying && position === 0}
          />
        </button>
      </div>
      <div>
        <button
            className="flex mx-auto px-auto items-center place-content-center place-self-center justify-self-center border-none overflow-hidden"
            onClick={() => setMuted(!isMuted)}
        >
          <ReactPlayer
            url="https://res.cloudinary.com/drdejidls/video/upload/v1667411156/Videos/se%C3%B1ales_mh0fvk.mp4"
            width="100%"
            loop={true}
            height="100vh"
            muted={isMuted}
            controls={false}
            playing={isPlaying && position === 1}
          />
        </button>
      </div>
      <div>
        <button
            className="flex mx-auto px-auto items-center place-content-center place-self-center justify-self-center border-none overflow-hidden"
            onClick={() => setMuted(!isMuted)}
        >
          <ReactPlayer
            url="https://res.cloudinary.com/drdejidls/video/upload/v1667411152/Videos/tips_eissko.mp4"
            width="100%"
            loop={true}
            height="100vh"
            muted={isMuted}
            controls={false}
            playing={isPlaying && position === 2}
          />
        </button>
      </div>
      <div>
        <button
            className="flex mx-auto px-auto items-center place-content-center place-self-center justify-self-center border-none overflow-hidden"
            onClick={() => setMuted(!isMuted)}
        >
          <ReactPlayer
            url="https://res.cloudinary.com/drdejidls/video/upload/v1667411149/Videos/ortodoncia_dmccam.mp4"
            width="100%"
            loop={true}
            height="100vh"
            muted={isMuted}
            controls={false}
            playing={isPlaying && position === 3}
          />
        </button>
      </div>
      <div>
        <button
            className="flex mx-auto px-auto items-center place-content-center place-self-center justify-self-center border-none overflow-hidden"
            onClick={() => setMuted(!isMuted)}
        >
          <ReactPlayer
            url="https://res.cloudinary.com/drdejidls/video/upload/v1667411149/Videos/redes_mz3ntj.mp4"
            width="100%"
            loop={true}
            height="100vh"
            muted={isMuted}
            controls={false}
            playing={isPlaying && position === 4}
          />
        </button>
      </div>
    </Carousel>
  );
};

export default PublicacionesUI;
