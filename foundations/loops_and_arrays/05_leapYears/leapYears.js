const leapYears = function(paraYear) {
    if (paraYear % 100 === 0 && paraYear % 400 === 0) {
        return true;
    }else if (paraYear % 4 === 0 && paraYear % 100 !== 0) {
        return true;
    }
    return false;
};

// Do not edit below this line
module.exports = leapYears;
