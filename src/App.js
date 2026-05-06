import React, { useState } from "react";
import "./App.css";

function App() {

    const [randomNumber, setRandomNumber] = useState(null);

    const generateRandomNumber = () => {

        const number = Math.floor(Math.random() * 100) + 1;

        setRandomNumber(number);

    };

    return (

        <
        div className = "container" >

        <
        div className = "random-box" >

        <
        h1 > Random Number Generator < /h1>

        {
            randomNumber === null ?

                <
                p > No number generated yet < /p>

            :

            <
            h2 > { randomNumber } < /h2>
        }

        <
        button onClick = { generateRandomNumber } >
        Generate Number <
        /button>

        <
        /div>

        <
        /div>

    );
}

export default App;