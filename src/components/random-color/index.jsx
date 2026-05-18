import { useEffect, useState } from "react";
import "./styles.css";
export default function RandomColor() {

    const [color, setColor] = useState('#000000');
    const [colorType, setColorType] = useState('');


    function getRabdomValueByNumber(number) {
        return Math.floor(Math.random() * number);
    }

    function handleRandomRGBColor() {
        const redValue = getRabdomValueByNumber(256);
        const greenValue = getRabdomValueByNumber(256);
        const blueValue = getRabdomValueByNumber(256);
        setColor(`rgb(${redValue}, ${greenValue}, ${blueValue})`);
    }

    function handleRandomHexColor() {
        const hexValules = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f'];
        let hexColor = '#';
        for (let i = 0; i < 6; i++) {
            const index = getRabdomValueByNumber(hexValules.length - 1);
            hexColor += hexValules[index];
        }
        setColor(hexColor);
    }

    function generateRandomColor() {
        if (colorType === 'rgb') {
            handleRandomRGBColor();
        }
        else {
            handleRandomHexColor();
        }

    }
    useEffect(() => {
        if (colorType === 'rgb') {
            handleRandomRGBColor();
        }
        else {
            handleRandomHexColor();
        }
    }, [colorType])
    return (
        <div className="random-color" style={{ "backgroundColor": color, "width": "100vw", height: "100vw" }} >

            <div className="container">
                <button onClick={() => setColorType('rgb')}>Generate RGB Color</button>
                <button onClick={() => setColorType('hex')}>Generate Hex Color</button>
                <button onClick={() => generateRandomColor()}>Generate Random Color</button>
            </div>

            <div className="colorInfo">
                <div>{colorType}</div>
                <div>{color}</div>
            </div>


        </div>


    )

}