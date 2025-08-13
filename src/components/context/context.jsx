import { createContext, useState } from "react";
import runChat from "../config/gemini";
import { marked } from "marked";

export const Context = createContext();

const Contextprovider = ({ children }) => {
  const [input, setInput] = useState(""); //Stores the text the user types.
  const [recentPrompt, setRecentPrompt] = useState(""); //Keeps the last prompt you sent to the chatbot.
  const [prevPrompts, setPrevPrompts] = useState([]); //Stores a list of previous prompts.
  const [showResult, setShowResult] = useState(false); //A boolean to control whether to show the AI’s response on screen.
  const [loading, setLoading] = useState(false); //Shows if the AI is still thinking / generating a response.
  const [resultData, setResultdata] = useState(""); //Stores the response text from the AI (like Gemini).

  const onSent = async (prompt) => {
    setResultdata("");
    setLoading(true);
    setShowResult(true);
    let response;
    if (prompt !== undefined) {
      const response = await runChat(prompt);
      setRecentPrompt(prompt);
      const htmlFormatted = marked.parse(response); // Convert Markdown to HTML
      setResultdata(htmlFormatted);
    } else {
      setPrevPrompts((currval) => [...currval, input]);
      setRecentPrompt(input);
      const response = await runChat(input);
      const htmlFormatted = marked.parse(response); // Convert Markdown to HTML
      setResultdata(htmlFormatted);
    }

    setLoading(false);
    setInput("");
  };

  const newChat = () => {
    setLoading(false);
    setShowResult(false);
  };
  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat,
  };
  return <Context.Provider value={contextValue}>{children}</Context.Provider>;
};
export default Contextprovider;
