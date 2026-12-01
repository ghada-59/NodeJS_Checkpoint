// Exercise 3, part 2: Read the content of welcome.txt.
const fs = require("fs");

fs.readFile("welcome.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Could not read the file:", err.message);
    return;
  }

  console.log(data);
});
