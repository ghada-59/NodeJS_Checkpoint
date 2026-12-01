// Exercise 3, part 1: Create welcome.txt and write one line into it.
const fs = require("fs");

fs.writeFile("welcome.txt", "Hello Node\n", (err) => {
  if (err) {
    console.error("Could not create the file:", err.message);
    return;
  }

  console.log("welcome.txt was created successfully.");
});
