import { createContext, useEffect, useState } from "react";
import main from "../config/gemeni";
// import main from "../config/gemeni";


export const AppContext = createContext();



const AppContextProvider = (props) => {

    const [input, setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [previousPrompt, setPreviousPromt] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState("");

    const delayPara = (index, nextWord) => {
        setTimeout(function () {
            setResultData(prev => prev + nextWord);
        }, 75*index)
    }


    const newChat = () => {
        setLoading(false);
        setShowResult(false);
    }

    const onSent = async(prompt) => {

        setResultData("");
        setLoading(true);
        setShowResult(true);

        let response;

        if(prompt !== undefined){

            response = await main(prompt);
            setRecentPrompt(prompt);
        }else{
            
            setPreviousPromt(prev => [...prev, input]);
            setRecentPrompt(input);
            response = await main(input);
        }

        const responseArray = response.split("**");
        let newResponse = "";

        for(let i = 0; i < responseArray.length; i++){
            if(i === 0 || i % 2 !== 1){
                newResponse += responseArray[i];
            }else{
                newResponse += "<b>" + responseArray[i] +"</b>"
            }
        }

        let newResponse2 = newResponse.split("*").join("</br>");
        

        let newResponseArray = newResponse2.split(" ");
        for(let i = 0; i < newResponseArray.length; i++){
            const nextWord = newResponseArray[i];
            delayPara(i, nextWord + " ");
        }
        setLoading(false);
        setInput("");

    }


    


    const contextValue = {
        input,
        setInput,
        previousPrompt,
        setPreviousPromt,
        onSent,
        recentPrompt,
        setRecentPrompt,
        showResult,
        setShowResult,
        loading,
        setLoading,
        resultData,
        setResultData,
        newChat

    }

    return <AppContext.Provider value={contextValue}>
        {props.children}
    </AppContext.Provider>
}


export default AppContextProvider;