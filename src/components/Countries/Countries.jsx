import React, { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {
  const [visitedCountry, setVisitedCountry] = useState([]);
  const [visitedFlags, setVisitedFlags] = useState([]);

  const handleVisitedCountries = (country) => {
    console.log("Badsha Vai", country);
    const newvisitedCountry = [...visitedCountry, country];
    setVisitedCountry(newvisitedCountry);
  };

  const handleVisitedFlags = () => {
    console.log("mariya");
  };

  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;
  return (
    <div>
      <h1>In The Countries: {countries.length}</h1>
      <h3>Total Country Visited: {visitedCountry.length}</h3>
      <ol>
        {visitedCountry.map((country) => (
          <li>{country.name.common}</li>
        ))}
      </ol>
      <div className="countries">
        {countries.map((country) => (
          <Country key={country.cca3.cca3} country={country}>
            handleVisitedCountries={handleVisitedCountries}
            handleVisitedFlags={handleVisitedFlags}
          </Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
