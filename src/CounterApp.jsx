import { useState } from "react";


function CounterApp() {
    const [count, setcounter] = useState(0);
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : "light");


    }
    const incriment = () => {
        setcounter(count+1);
    }

    const decriment = () => {
        setcounter(count-1);
    }

    const reset = () => {
     setcounter(0);
    }

    return(
        <>
            <div className={`w-screen h-screen ${theme === "light" ? "bg-white text-black" : "bg-gray-900 text-white"}`}>
            <div className = "container mx-auto">
            <button className="bg-green-700 px-10 py-1 rounded-2xl my-10" onClick={toggleTheme}>switch to {theme === "light" ? "drak" : "light"} mode</button>
            <h1 className="bg-green-600 text-center rounded-2xl mt-2 p-1 text-2xl">Counter app</h1>
            <h2 className="bg-red-700 my-5 text-amber-300 p-2 text-center text-4xl rounded-2xl">{count}</h2>
            <div className="flex gap-50 place-content-center mt-10">
            <button className="bg-green-600 text-2xl text-white w-20 h-10 rounded-2xl " onClick={reset}>Reset</button>
            <button className="bg-green-600 text-2xl text-white w-20 h-10 rounded-2xl " onClick={incriment}>+</button>
            <button className="bg-green-600 text-2xl text-white w-20 h-10 rounded-2xl " onClick={decriment}>-</button>
            </div>
            </div>
            </div>
        </>
    )
}

export default CounterApp