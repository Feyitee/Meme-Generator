import React from "react";
import { useState } from "react";

const Main = () => {
  const [text, setText] = React.useState({
    Toptext: "One does not simply",
    Bottomtext: "Walk into mordor",
    ImageURL: "http://i.imgflip.com/1bij.jpg",
  });
  return (
    <main>
      <div className="form">
        <label>
          {text.Toptext}
          <input type="text" placeholder="One does not simply" name="topText" />
        </label>

        <label>
          {text.Bottomtext}
          <input type="text" placeholder="Walk into Mordor" name="bottomText" />
        </label>
        <button>Get a new meme image 🖼</button>
      </div>
      <div className="meme">
        <img src={text.ImageURL} />
        <span className="top">One does not simply</span>
        <span className="bottom">Walk into Mordor</span>
      </div>
    </main>
  );
};

export default Main;
