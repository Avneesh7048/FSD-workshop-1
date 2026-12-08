import http from "http";
const userData = [{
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
        res.end(JSON.stringify(userData));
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
            userData.push(newUser);
            res.statusCode = 201;
            res.end(JSON.stringify(newUser));
        });
    } else if (url === "/users" && method === "GET") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(userData));
    } else if (url.startsWith("/users/") && method === "GET") {
        const id = url.split("/")[2];
        const user = userData.find((u) => u.id == id);
        if (!user) {
            res.statusCode = 404;
            return res.end("User not found");
        }
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(user));
    }
});
server.listen(4000,()=>{
    console.log("Server is running on port number 4000");
})