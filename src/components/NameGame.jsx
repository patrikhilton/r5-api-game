import { useState, useEffect } from "react";

const names = ["patrik", "maria", "sven", "giovanni", "yuki", "olga", "carlos", "fatima"];
const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

function NameGame() {
  const [result, setResult] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [options, setOptions] = useState(["SE", "IT", "BR"]);

  // NEW: the function that gets data from the API
  const fetchData = async (name) => {
    try {
      const response = await fetch(`https://api.nationalize.io?name=${name}`);
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.log("Error fetching data", error);
    }
  };

  const generateName = () => {
    setRevealed(false);
    const randomIndex = Math.floor(Math.random() * names.length);
    const randomName = names[randomIndex];
    fetchData(randomName);
  };

  // NEW: run fetchData once, when the page loads
  // useEffect(() => {
  //   fetchData("patrik");
  //  }, []);

  return (
    <div>
      <h1>Guess the Country</h1>
      <button onClick={generateName}>New name</button>

      {result && result.country && result.country.length > 0 && (
        <div>
          <p>Name: {result.name}</p>

          <div>
            {options.map((code, index) => (
              <button key={index}>{countryNames.of(code)}</button>
            ))}
          </div>

          <button onClick={() => setRevealed(true)}>Show answer</button>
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