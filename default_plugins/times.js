/* Time Parser */
function Times(knwl) {
    
    this.languages = {
        'english': true,
    };
    
    this.calls = function() {

        var words = knwl.words.get('words'), times = [];
        for (var i = 0; i < words.length; i++) {
            var timeObj = {};
            var testTime = words[i].split(":");
            if (testTime.length === 2) {
                var daynight = false;
                var meridiemMatch = testTime[1].match(/^(\d{1,2})(am|pm|a|p)$/);
                if (meridiemMatch) {
                    testTime[1] = meridiemMatch[1];
                    daynight = meridiemMatch[2].charAt(0) === 'a' ? 'AM' : 'PM';
                }
                if (!isNaN(testTime[0]) && !isNaN(testTime[1])) {
                    if (testTime[0] > 0 && testTime[0] < 13) {
                        if (testTime[1] >= 0 && testTime[1] < 61) {
                            if (words[i + 1] === "pm") {
                                timeObj.hour = testTime[0];
                                timeObj.minute = testTime[1];
                                timeObj.daynight = "PM",
                                timeObj.preview = knwl.tasks.preview(i);
                                timeObj.found = i;
                                times.push(timeObj);
                            } else if (words[i + 1] === "am") {
                                timeObj.hour = testTime[0];
                                timeObj.minute = testTime[1];
                                timeObj.daynight = "AM",
                                timeObj.preview = knwl.tasks.preview(i);
                                timeObj.found = i;
                                times.push(timeObj);
                            } else {
                                if (daynight !== false) {
                                    timeObj.hour = testTime[0];
                                    timeObj.minute = testTime[1];
                                    timeObj.daynight = daynight,
                                    timeObj.preview = knwl.tasks.preview(i);
                                    timeObj.found = i;
                                    times.push(timeObj);
                                }
                            }
                        }
                    }
                }
            }

        }
        for (var i = 0; i < words.length; i++) {
            var timeObj = {};
            if (words[i].split(":").length === 1) {
                var hourMatch = words[i].match(/^(\d{1,2})(am|pm|a|p)$/);
                if (isNaN(words[i]) !== true) { //is a number
                    var temp = parseInt(words[i]);
                    if (temp > 0 && temp < 13) {
                        if (words[i + 1] === "am" || words[i + 1] === "pm") {
                            timeObj.hour = temp;
                            timeObj.minute = '00';
                            timeObj.daynight = words[i + 1].toUpperCase(),
                            timeObj.preview = knwl.tasks.preview(i);
                            timeObj.found = i;
                            times.push(timeObj);
                        }
                    }
                } else if (hourMatch) {
                    var temp = parseInt(hourMatch[1], 10);
                    if (temp > 0 && temp < 13) {
                        timeObj.hour = temp;
                        timeObj.minute = '00';
                        timeObj.daynight = hourMatch[2].charAt(0) === 'a' ? 'AM' : 'PM';
                        timeObj.preview = knwl.tasks.preview(i);
                        timeObj.found = i;
                        times.push(timeObj);
                    }
                }
            }
        }
        return times;
    };
};
module.exports = Times;
