const repeatString = function(str, repeats) {
    let repeatString = "";
    if (repeats < 0) {
        repeatString = "ERROR";
    }else{
        for (let i = 0; i < repeats; i++) {
            repeatString += str;
        }
    }
    return repeatString;

};

// Do not edit below this line
module.exports = repeatString;
