"use strict";

const path = require("node:path");
const fs = require("node:fs");
const EventEmitter = require("node:events");
const emitter = new EventEmitter();
const os = require("node:os");

const codingQuestion = (function (start = 1, end = 17) {
  let current = start;

  return {
    next() {
      if (current <= end) {
        return `Coding Question #${current++}`;
      } else {
        return "Coding Questions Finished 🥳";
      }
    },
  };
})();

// ─────────────────────────────────────────────

console.log(codingQuestion.next());
function one() {
  console.log(`File: ${__filename}, Dir: ${__dirname}`);
}

one();
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function two(filePath) {
  return path.basename(filePath);
}

console.log(two("/user/file/report.pdf"));
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function three(obj) {
  const res = path.format(obj);
  return path.normalize(res);
}

console.log(three({ dir: "/folder", name: "app", ext: ".js" }));
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function four(filePath) {
  const res = path.extname(filePath);
  return res || "Please Pass a File, NOT a Directory";
}

console.log(four("/docs/README.md"));
console.log(four("/docs/"));
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function five(filePath) {
  const res = path.parse(filePath);

  // delete res.base;
  // delete res.dir;
  // delete res.root;
  // return res;

  const { name, ext } = res;
  return { name, ext };
}

console.log(five("/home/app/main.js"));
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function six(filePath) {
  return path.isAbsolute(filePath);
}

console.log(six("/home/user/file.txt"));
console.log(six("file.txt"));
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function seven(...segments) {
  return path.join(...segments);
}

console.log(seven("src", "components", "App.js"));
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function eight(filePath) {
  return path.resolve(filePath);
}

console.log(eight("./index.js"));
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function nine(path1, path2) {
  return path.join(path1, path2);
}

console.log(nine("/folder1", "/folder2/file.txt"));
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function ten(filePath) {
  fs.unlink(filePath, (error) => {
    if (!error) console.log(`The ${path.basename(filePath)} is Deleted`);
    else console.log(`Error Deleting the File: ${error.message}`);
  });
}

// ten("./text.txt");
console.log("Deletion is Async");
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function eleven(dirName) {
  const absPath = path.resolve(dirName);
  const baseName = path.basename(dirName);

  try {
    fs.mkdirSync(absPath);
    console.log(`Directory: ${baseName} Created Successfully!`);
  } catch (error) {
    if (error.code === "EEXIST") {
      console.log(`Directory: ${baseName} Already Exists!`);
    } else {
      console.error(`Error Creating Directory: ${error.message}`);
    }
  }
}
// eleven("./myDirectory");
console.log("Creating a Folder");
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

// twelve
emitter.on("start", () => {
  console.log("Welcome Event Triggered!");
});

emitter.emit("start");
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

// thirteen
emitter.on("login", (user) => {
  console.log(`User Logged in: ${user}`);
});

emitter.emit("login", "Ahmed");
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function fourteen(filePath) {
  const absPath = path.resolve(filePath);

  try {
    const data = fs.readFileSync(absPath, "utf-8");
    console.log(`The File Content => ${data}`);
  } catch (error) {
    console.error(`Error Reading File: ${error.message}`);
  }
}

fourteen("./text.txt");
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function fifteen(filePath, content = "Hello World!") {
  const absPath = path.resolve(filePath);

  fs.writeFile(absPath, content, (error) => {
    // Guard Clause
    if (error) {
      console.error(`Error Writing File: ${error.message}`);
      return;
    }

    console.log("File Written Successfully!");
  });
}

// fifteen("./myDirectory/text.txt");
console.log("Async Write Operation");
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function sixteen(filePath) {
  const absPath = path.resolve(filePath);
  return fs.existsSync(absPath);
}

console.log(sixteen("myDirectory/text.txt"));
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());

function seventeen() {
  return { Platform: os.platform(), Arch: os.arch() };
}

console.log(seventeen());
console.log("─────────────────────────────────────────────");
console.log(codingQuestion.next());
console.log("─────────────────────────────────────────────");
