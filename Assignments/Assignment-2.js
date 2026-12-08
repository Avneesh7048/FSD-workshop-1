import http from "http";
const usersList = [{
    id: 101,
    name: "Avneesh",
    email: "avneesh@example.com"
}];
const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;
    if (url === "/msg" && method === "GET") {
        res.end("Welcome message from Avneesh's server");
    }
    else if (url === "/sys" && method === "GET") {
        res.end("System information endpoint");
    }
    else if (url === "/data" && method === "GET") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(usersList));
    } else if (url === "/create" && method === "POST") {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });
        req.on("end", () => {
            const newData = JSON.parse(body);
            const newUser = {
                id: newData.id,
                name: newData.name,
                email: newData.email
            };
            usersList.push(newUser);
            res.statusCode = 201;
            res.end(JSON.stringify(newUser));
        });
    } else if (url === "/users" && method === "GET") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(usersList));
    }
});
server.listen(3000,()=>{
    console.log("Server is running on port number 3000");
})