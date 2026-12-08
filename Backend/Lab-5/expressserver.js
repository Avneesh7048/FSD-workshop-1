import express from "express";

const app = express();
app.use(express.json());

const userData = [
  { id: 101, name: "Avneesh", email: "avneesh@example.com" },
];

app.get("/msg", (req, res) => {
  res.status(200).json({ message: "Welcome user" });
});

app.post("/user", (req, res) => {
  res.status(200).json({ message: "User added successfully" });
});

app.put("/user/:id", (req, res) => {
  res.status(200).json({ message: "User updated successfully" });
});

app.delete("/user/:id", (req, res) => {
  res.status(200).json({ message: "User deleted successfully" });
});

app.get("/user", (req, res) => {
  res.status(200).json({
    message: "Data received",
    data: userData,
  });
});

app.post("/create", (req, res) => {
  const { id, name, email } = req.body;
  const newUser = { id, name, email };
  userData.push(newUser);
  res.status(201).json({ message: "User created successfully", data: newUser });
});

app.put("/edit/:id", (req, res) => {
  const id = req.params.id;
  const index = userData.findIndex((user) => user.id == id);
  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }
  const { name, email } = req.body;
  userData[index] = {
    ...userData[index],
    ...(name !== undefined && { name }),
    ...(email !== undefined && { email }),
  };
  res.status(200).json({ message: "User updated successfully", data: userData[index] });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
