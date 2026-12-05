const sumAll = function(fir, sec) {
    if ( !Number.isInteger(fir) || !Number.isInteger(sec) || fir < 0 || sec < 0) {
        return "ERROR";
    }
    let min = Math.min(fir, sec);
    let max = Math.max(fir, sec);
    let ret = 0;
    for (let i = min; i <= max; i++) {
        ret += i;
    }   
    return ret;
};

// Do not edit below this line
module.exports = sumAll;
