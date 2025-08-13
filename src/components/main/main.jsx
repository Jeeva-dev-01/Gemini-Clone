import React, { useContext } from "react";
import Mainstyle from "./main.module.scss";
import user from "./../assests/user_icon.png";
import compass from "./../assests/compass_icon.png";
import bulb from "./../assests/bulb_icon.png";
import message from "./../assests/message_icon.png";
import code from "./../assests/code_icon.png";
import galleryicon from "./../assests/gallery_icon.png";
import micico from "./../assests/mic_icon.png";
import sendicon from "./../assests/send_icon.png";
import { Context } from "../context/context";
import geminiicon from "./../assests/gemini_icon.png";

const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input,
  } = useContext(Context);
  return (
    <div>
      <main>
        <div className={Mainstyle.container}>
          <div className={Mainstyle.mainmenu}>
            <div className={Mainstyle.main}>
              <div className={Mainstyle.mainstyle}>
                <p>Gemini</p>
                <img src={user} alt="" className={Mainstyle.usericon} />
              </div>
            </div>
            <div className={Mainstyle.maincontainer}>
              <div className={Mainstyle.mainstyle}>
                {!showResult ? (
                  <>
                    <div className={Mainstyle.greet}>
                      <p className={Mainstyle.greetname}>
                        <span>Hello, Dev.</span>
                      </p>
                      <p className={Mainstyle.greetname}>
                        How can I help you today?
                      </p>
                    </div>

                    <div className={Mainstyle.cardsholder}>
                      <div className={Mainstyle.cards}>
                        <p>
                          Suggest beautiful places to see on an upcoming road
                          strip
                        </p>
                        <img src={compass} alt="" />
                      </div>
                      <div className={Mainstyle.cards}>
                        <p>Briefly summarize this concept:urban planning</p>
                        <img src={bulb} alt="" />
                      </div>
                      <div className={Mainstyle.cards}>
                        <p>
                          Brainstrom team bonding activities for our work
                          retreat
                        </p>
                        <img src={message} alt="" />
                      </div>
                      <div className={Mainstyle.cards}>
                        <p>Improve the readability of the following code</p>
                        <img src={code} alt="" />
                      </div>
                    </div>
                  </>
                ) : (
                  <div className={Mainstyle.result}>
                    <div className={Mainstyle.resulttitle}>
                      <img src={user} alt="" />
                      <p>{recentPrompt}</p>
                    </div>
                    <div className={Mainstyle.resultdata}>
                      <img src={geminiicon} alt="" />
                      {loading ? (
                        <div className={Mainstyle.loader}>
                          <hr />
                          <hr />
                          <hr />
                        </div>
                      ) : (
                        <p
                          dangerouslySetInnerHTML={{ __html: resultData }}
                          className={Mainstyle.resultdisplaystyle}
                        ></p>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <div className={Mainstyle.bottom}>
                <div className={Mainstyle.searchbox}>
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && input.trim() !== "") {
                        onSent();
                      }
                    }}
                    type="text"
                    name=""
                    id=""
                    placeholder="Enter a prompt here"
                  />
                  <div>
                    <img src={galleryicon} alt="" />
                    <img src={micico} alt="" />
                    <img onClick={() => onSent()} src={sendicon} alt="" />
                  </div>
                </div>
                <div className={Mainstyle.lastpara}>
                  <p>
                    Gemini may display inaccurate info,including about people ,
                    so please double-check its responses.Your privacy and gemini
                    apps
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Main;
