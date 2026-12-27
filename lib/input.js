// Shared input reader. It runs in the browser.

// Reads the file chosen on the page and gives its text to the callback function.
function readInput(file, callback) {
  var reader = new FileReader();

  reader.onload = function () {
    callback(reader.result);
  };

  reader.readAsText(file);
}

// Files can have Windows (\r\n) or Unix (\n) line endings.
function getLines(text) {
  return text.split(/\r?\n/);
}
