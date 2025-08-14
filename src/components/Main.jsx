import React from "react";
import { useState } from "react";

const Main = () => {
  const [meme, setMeme] = React.useState({
    Toptext: "One does not simply",
    Bottomtext: "Walk into mordor",
    ImageURL: "http://i.imgflip.com/1bij.jpg",
  });

  function handleChange(e) {
    const { value } = e.currentTarget;
    setMeme((prevMeme) => ({
      ...prevMeme,
      Toptext: value,
    }));
  }
  return (
    <main>
      <div className="form">
        <label>
          Top text
          <input
            type="text"
            placeholder="One does not simply"
            name="topText"
            onChange={handleChange}
          />
        </label>

        <label>
          Bottom Text
          <input type="text" placeholder="Walk into Mordor" name="bottomText" />
        </label>
        <button>Get a new meme image 🖼</button>
      </div>
      <div className="meme">
        <img src={meme.ImageURL} />
        <span className="top">{meme.Toptext}</span>
        <span className="bottom">{meme.Bottomtext}</span>
      </div>
    </main>
  );
};

export default Main;
