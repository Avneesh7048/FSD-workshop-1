import http from "http";

const userdata = [
  {
    id: 1,
    name: "Avneesh",
    email: "avneesh@example.com",
  },
];

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === "/msg" && method === "GET") {
    res.end("Welcome to my HTTP server");
  } else if (url === "/sys" && method === "GET") {
    res.end("This is system information");
  } else if (url === "/data" && method === "GET") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(userdata));
  } else if (url === "/user" && method === "GET") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(userdata[0]));
  } else if (url.startsWith("/user/") && method === "GET") {
    const id = url.split("/")[2];
    const user = userdata.find((u) => u.id == id);

    if (!user) {
      res.statusCode = 404;
      return res.end("User not found");
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(user));
  } else if (url === "/create" && method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const newData = JSON.parse(body);
      const newuserData = {
        id: userdata.length + 1,
        name: newData.name,
        email: newData.email,
      };

      userdata.push(newuserData);
      res.statusCode = 201;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(newuserData));
    });
  } else if (url.startsWith("/user/") && method === "DELETE") {
    const id = url.split("/")[2];
    const userIndex = userdata.findIndex((u) => u.id == id);

    if (userIndex === -1) {
      res.statusCode = 404;
      return res.end("User not found");
    }

    userdata.splice(userIndex, 1);
    res.statusCode = 200;
    res.end("User deleted successfully");
  } else {
    res.statusCode = 404;
    res.end("No response for this request");
  }
});

server.listen(3010, () => {
  console.log("Server is running on port 3010");
});
