import { useState, useEffect } from "react";
import "./NameGame.css";

const names = ["patrik", "maria", "sven", "giovanni", "yuki", "olga", "carlos", "fatima"];
const countryCodes = ["SE", "IT", "BR", "JP", "RU", "ES", "NG", "US", "DE", "FR", "IN", "TR", "MX", "CN", "GB"];
const TEST_MODE = false; // true = fake data, false = real API
const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

function NameGame({ onLogout }) {
  const [result, setResult] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [options, setOptions] = useState([]);
  const [guess, setGuess] = useState(null);
  const [score, setScore] = useState(0);

  const makeOptions = (correct) => {
    const wrong = countryCodes
      .filter((code) => code !== correct)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    return [correct, ...wrong].sort(() => Math.random() - 0.5);
  };


  // NEW: the function that gets data from the API
  const fetchData = async (name) => {
    if (TEST_MODE) {
      const fakeData = {
        name: name,
        country: [{ country_id: "SE", probability: 0.32 }],
      };
      setResult(fakeData);
      setOptions(makeOptions(fakeData.country[0].country_id));
      return;
    }
    try {
      const response = await fetch(`https://api.nationalize.io?name=${name}`);
      const data = await response.json();
      setResult(data);
      if (data.country && data.country.length > 0) {
        setOptions(makeOptions(data.country[0].country_id));
      }
    } catch (error) {
      console.log("Error fetching data", error);
    }
  };

  const generateName = () => {
    setRevealed(false);
    setGuess(null);
    const randomIndex = Math.floor(Math.random() * names.length);
    const randomName = names[randomIndex];
    fetchData(randomName);
  };
  
  const handleGuess = (code) => {
    if (guess || revealed) return;
    setGuess(code);
    setRevealed(true);
    if (code === result.country[0].country_id) {
      setScore((s) => s + 1);
    }
  };

  // NEW: run fetchData once, when the page loads
  // useEffect(() => {
  //   fetchData("patrik");
  //  }, []);

  return (
    <div className="name-game">
      <h1>Guess the Country</h1>
      <button onClick={onLogout}>Log out</button>
      <p className="score">Score: {score}</p>
      <button className="new-btn" onClick={generateName}>New name</button>

      {result && result.country && result.country.length > 0 && (
        <div>
          <p className="name">Name: {result.name}</p>

          <div className="options">
            {options.map((code, index) => (
              <button key={index} onClick={() => handleGuess(code)}>{countryNames.of(code)}</button>
            ))}
          </div>

          {!revealed && (
            <button onClick={() => setRevealed(true)}>Give up</button>
          )}
          {guess && (
            <p className="result">{guess === result.country[0].country_id ? "✅ Correct!" : "❌ Wrong!"}</p>
          )}
          {revealed && (
            <p>
              Most likely country: {countryNames.of(result.country[0].country_id)} ({Math.round(result.country[0].probability * 100)}%)
            </p>
          )}
        </div>
      )}

      {result && !(result.country && result.country.length > 0) && (
        <p>No country data right now. Try another name, or try again tomorrow.</p>
      )}
    </div>
  );
}

export default NameGame;