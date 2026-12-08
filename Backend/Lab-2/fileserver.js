import fs from "node:fs/promises";

const filepath = "data.txt";

async function createfile(content) {
  try {
    await fs.writeFile(filepath, content, "utf8");
    console.log("File created successfully");
  } catch (err) {
    console.error("Error creating file:", err);
  }
}

async function readfile() {
  try {
    const data = await fs.readFile(filepath, "utf8");
    console.log("File content:", data);
    return data;
  } catch (err) {
    console.error("Error reading file:", err);
  }
}

async function appendfile(content) {
  try {
    await fs.appendFile(filepath, `\n${content}`, "utf8");
    console.log("File updated successfully");
  } catch (err) {
    console.error("Error updating file:", err);
  }
}

async function deletefile() {
  try {
    await fs.unlink(filepath);
    console.log("File deleted successfully");
  } catch (err) {
    console.error("Error deleting file:", err);
  }
}

await createfile("Hello, this is a sample file content.");
await readfile();
