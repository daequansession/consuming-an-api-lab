import moment from "moment";

const date = new Date();
const latitude = 28.608;
const longitude = 80.8084;

const times = SunCalc.getTimes(date, latitude, longitude);

const sunrise = moment(times.sunrise).format("LT");
const sunset = moment(times.sunset).format("LT");

console.log(`Sunrise: ${sunrise}`);
console.log(`Sunset: ${sunset}`);
