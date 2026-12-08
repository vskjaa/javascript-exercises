const convertToCelsius = function(temp) {
  let fullTemp = (temp - 32) * (5 / 9);
  return +fullTemp.toFixed(1); //+ truncates trailing 0s
};

const convertToFahrenheit = function(temp) {
  let fullTemp = (temp * (9 / 5) + 32);
  return +fullTemp.toFixed(1); //+ truncates trailing 0s
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
