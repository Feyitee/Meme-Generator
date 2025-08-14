import React from "react";
import { useState } from "react";

const Main = () => {
  const [meme, setMeme] = React.useState({
    Toptext: "One does not simply",
    Bottomtext: "Walk into mordor",
    ImageURL: "http://i.imgflip.com/1bij.jpg",
  });

  function handleChange(e) {
    const { value, name } = e.currentTarget;
    setMeme((prevMeme) => ({
      ...prevMeme,
      [name]: value,
    }));
  }
  return (
    <main>
      <div className="form">
        <label>
          Top text
          <input
            type="text"
            placeholder={meme.Toptext}
            name="Toptext"
            onChange={handleChange}
            value={meme.Toptext}
          />
        </label>

        <label>
          Bottom Text
          <input
            type="text"
            placeholder={meme.Bottomtext}
            name="Bottomtext"
            onChange={handleChange}
            value={meme.Bottomtext}
          />
        </label>
        <button>A message to the love of my life</button>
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
