import React, { useContext, useState } from "react";
import Sidebarstyle from "./sidebar.module.scss";
import menuicon from "./../assests/menu_icon.png";
import plusicon from "./../assests/plus_icon.png";
import messageicon from "./../assests/message_icon.png";
import question from "./../assests/question_icon.png";
import history from "./../assests/history_icon.png";
import setting from "./../assests/setting_icon.png";
import { Context } from "../context/context";

const Sidebar = () => {
  const { onSent, prevPrompts, setRecentPrompt, newChat } = useContext(Context);
  const [extend, setExtend] = useState(false);

  const loadprompt = async (prompt) => {
    setRecentPrompt(prompt);
    await onSent(prompt);
  };
  return (
    <div>
      <aside>
        <div className={Sidebarstyle.container}>
          <div className={Sidebarstyle.sidebar}>
            <div className={Sidebarstyle.top}>
              <img
                src={menuicon}
                alt=""
                onClick={() => setExtend(!extend)}
                className={Sidebarstyle.menuicon}
              />
              <div className={Sidebarstyle.newchat} onClick={newChat}>
                <img src={plusicon} alt="" />
                {extend ? <p>New Chat</p> : ""}
              </div>
              {extend ? (
                <div className={Sidebarstyle.recent}>
                  <p className={Sidebarstyle.recentheading}>Recent</p>
                  {prevPrompts.map((item, index) => {
                    return (
                      <div
                        className={Sidebarstyle.recententry}
                        onClick={() => loadprompt(item)}
                      >
                        <img src={messageicon} alt="" />
                        <p>{item}</p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                ""
              )}
            </div>
            <div className={Sidebarstyle.bottom}>
              <div className={Sidebarstyle.question}>
                <img src={question} alt="" />
                {extend ? <p>Help</p> : ""}
              </div>
              <div className={Sidebarstyle.history}>
                <img src={history} alt="" />
                {extend ? <p>Activities</p> : ""}
              </div>
              <div className={Sidebarstyle.setting}>
                <img src={setting} alt="" />
                {extend ? <p>Setting</p> : ""}
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
