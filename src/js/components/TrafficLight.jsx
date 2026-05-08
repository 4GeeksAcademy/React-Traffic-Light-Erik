import { useState } from "react";
import "../../styles/traffic-light.css"
const TrafficLight = () => {
    const [light, setLight] = useState("");
    return (
    <div className="main-container">
        <div className="cable"></div>
        <div className="wrapper">
            <div className="button-container">
                 
                <button className={`btn red ${light === "red" ? "redActive" : ""}`}
                    onClick={() => {
                        setLight("red")
                    }}
                >
                </button>

                <button className={`btn yellow ${light === "yellow" ? "yellowActive" : ""}`}
                    onClick={() => {
                        setLight("yellow")
                    }}
                >
                </button>

                <button className={`btn green ${light === "green" ? "greenActive" : ""}`}
                    onClick={() => {
                        setLight("green")
                    }}
                >
                </button>

            </div>
        </div>
        <button className="alternate"
            onClick={() => {
                if (light === "red") setLight("green");
                if (light === "green") setLight("yellow");
                if (light === "yellow") setLight("red");
            }}
        >Alternate
        </button>
    </div>
    )
}

export default TrafficLight;