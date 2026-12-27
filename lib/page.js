// Logic of index.html: loads the scripts of the chosen day and shows its results.

// 1 -> "01"
function twoDigits(number) {
  return String(number).padStart(2, "0");
}

// The day comes from the address, for example index.html?day=1
// Without it the last day of the list is used.
function getCurrentDay() {
  var number = parseInt(new URLSearchParams(location.search).get("day"));

  for (var i = 0; i < days.length; i++) {
    if (days[i].number === number) {
      return days[i];
    }
  }

  return days[days.length - 1];
}

function showDayList(currentDay) {
  var select = document.getElementById("day");

  for (var i = 0; i < days.length; i++) {
    var option = document.createElement("option");
    option.value = days[i].number;
    option.textContent = days[i].number + ": " + days[i].title;
    option.selected = days[i] === currentDay;
    select.appendChild(option);
  }

  // Opening the page again keeps the scripts of different days apart.
  select.onchange = function () {
    location.search = "?day=" + select.value;
  };
}

function loadScript(path) {
  var script = document.createElement("script");
  script.src = path;
  script.async = false; // keeps the order: solutions first, then tests

  script.onerror = function () {
    addTestResult(path, false, "the file is not found");
  };

  document.body.appendChild(script);
}

function showResult(part, day, text) {
  var solution = window[day.name + "_" + twoDigits(part)];
  var result;

  if (solution === undefined) {
    result = "no solution";
  } else {
    try {
      result = solution(text);
    } catch (error) {
      result = error.message;
    }
  }

  document.getElementById("result_" + part).textContent = result;
}

function openDay(day) {
  var title = "Day " + day.number + ": " + day.title;
  document.title = title;
  document.getElementById("title").textContent = title;

  var path = "day_" + twoDigits(day.number) + "/day_" + twoDigits(day.number);
  loadScript(path + "_1.js");
  loadScript(path + "_2.js");
  loadScript(path + "_test.js");

  document.getElementById("file").onchange = function () {
    if (this.files.length > 0) {
      readInput(this.files[0], function (text) {
        showResult(1, day, text);
        showResult(2, day, text);
      });
    }
  };
}

var currentDay = getCurrentDay();
showDayList(currentDay);
openDay(currentDay);
