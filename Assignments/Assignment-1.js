import fs from "node:fs";

const filepath = "data.json";

function createFile(content = "Hello, World!") {
    fs.writeFile(filepath, content, (err) => {
        if (err) {
            console.error("Error creating file:", err);
        } else {
            console.log("File created successfully.");
        }
    });
}

function readFile() {
    fs.readFile(filepath, "utf8", (err, data) => {
        if (err) {
            console.error("Error reading file:", err);
        } else {
            console.log("File contents:", data);
        }
    });
}

function updateFile(newContent) {
    fs.appendFile(filepath, `\n${newContent}`, (err) => {
        if (err) {
            console.error("Error updating file:", err);
        } else {
            console.log("File updated successfully.");
        }
    });
}

function deleteFile() {
    fs.unlink(filepath, (err) => {
        if (err) {
            console.error("Error deleting file:", err);
        } else {
            console.log("File deleted successfully.");
        }
    });
}

createFile("Hello, FSD Workshop!");
readFile();
