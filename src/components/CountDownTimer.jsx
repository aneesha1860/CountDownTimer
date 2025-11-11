import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';

const CountDownTimer = () => {
    const [timeRemaining, setTimeRemaining] = useState(600);
    const [isRunning, setIsRunning] = useState(true);

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    };

    useEffect(() => {
        let intervalId;

        if (isRunning && timeRemaining > 0) {
            intervalId = setInterval(() => {
                setTimeRemaining((prev) => prev - 1);
            }, 1000);
        }

        if (timeRemaining === 0) {
            setIsRunning(false);
        }

        return () => clearInterval(intervalId);
    }, [isRunning, timeRemaining]);

    const toggleTimer = () => {
        setIsRunning((prev) => !prev);
    };

    return (
        <div style={styles.container}>
            <h1>Event Countdown</h1>
            <h2 style={styles.timer}>{formatTime(timeRemaining)}</h2>

            <button onClick={toggleTimer} style={styles.button}>
                {isRunning ? "Pause" : "Resume"}
            </button>
        </div>
    );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Arial, sans-serif",
  },
  timer: {
    fontSize: "4rem",
    margin: "20px 0",
  },
  button: {
    fontSize: "1rem",
    padding: "10px 20px",
    cursor: "pointer",
  },
};


export default CountDownTimer