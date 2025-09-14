const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();

// Middlewate to get req data into req.body
app.use(express.urlencoded({ extend: true }));

app.get("/home", (req, res) => {
  res.render("index.ejs");
});

app.get("/weather/show", (req, res) => {
  res.render("./weather/show.ejs", {
    weather: req.query.weather,
  });
});

app.post("/weather", async (req, res) => {
  //Obtain zip code from the body request.
  const zip = req.body.zip;
  const apiKey = process.env.API_KEY;
  //Use zip code and API key to make a request to open weather API.
  const weatherReq = await fetch(
    `api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={API key}}`
  );
  const weatherData = await weatherReq.json();
  // After weather data is received, redirect it to weather/show route with weather data
  res.redirect(`/weather.show?weather=${weatherData.main.temp}`);
});

app.listen(3000, () => {
  console.log("Listening on 3000");
});
