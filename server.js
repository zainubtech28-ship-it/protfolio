const http = require("http");
const fs = require("fs");
const path = require("path");
const EventEmitter = require("events");
const { MongoClient } = require("mongodb");

const emitter = new EventEmitter();

const PORT = 3000;

// MongoDB Connection
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

let db;

// Connect to MongoDB
async function connectDB() {

    try {

        await client.connect();

        db = client.db("portfolioDB");

        console.log("====================================");
        console.log("MongoDB Connected Successfully");
        console.log("Database :", db.databaseName);
        console.log("====================================");

    } catch (err) {

        console.log(err);

    }

}

// Server Started Event
emitter.on("serverStarted", () => {

    console.log("====================================");
    console.log("Portfolio Server Started");
    console.log(`Running at : http://localhost:${PORT}`);
    console.log("====================================");

});

// Page Visit Event
emitter.on("pageVisited", (page) => {

    console.log("Visited Page :", page);

});

const mimeTypes = {

    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".pdf": "application/pdf",
    ".ico": "image/x-icon"

};

const server = http.createServer((req, res) => {

    // ===============================
    // SAVE CONTACT FORM TO DATABASE
    // ===============================

    if (req.method === "POST" && req.url === "/contact") {

        let body = "";

        req.on("data", chunk => {

            body += chunk.toString();

        });

        req.on("end", async () => {

            try {

                const data = JSON.parse(body);

                await db.collection("contacts").insertOne({

                    name: data.name,
                    email: data.email,
                    subject: data.subject,
                    message: data.message,
                    createdAt: new Date()

                });

                res.writeHead(200, {

                    "Content-Type": "application/json"

                });

                res.end(JSON.stringify({

                    success: true,
                    message: "Message Sent Successfully"

                }));

            } catch (err) {

                console.log(err);

                res.writeHead(500, {

                    "Content-Type": "application/json"

                });

                res.end(JSON.stringify({

                    success: false,
                    message: "Database Error"

                }));

            }

        });

        return;

    }

    // ===============================
    // SERVE STATIC FILES
    // ===============================

    let fileName;

    if (req.url === "/") {

        fileName = "index.html";

    } else {

        fileName = req.url;

    }

    emitter.emit("pageVisited", fileName);

    const filePath = path.join(__dirname, fileName);

    const extension = path.extname(filePath).toLowerCase();

    const contentType = mimeTypes[extension] || "application/octet-stream";

    fs.readFile(filePath, (err, content) => {

        if (err) {

            if (err.code === "ENOENT") {

                res.writeHead(404, {

                    "Content-Type": "text/html"

                });

                res.end(`
                    <html>
                    <head>
                        <title>404</title>
                    </head>
                    <body style="font-family:Arial;text-align:center;padding-top:100px;">
                        <h1>404 - Page Not Found</h1>
                        <a href="/">Go Back Home</a>
                    </body>
                    </html>
                `);

            } else {

                res.writeHead(500, {

                    "Content-Type": "text/plain"

                });

                res.end("Internal Server Error");

            }

            return;

        }

        res.writeHead(200, {

            "Content-Type": contentType

        });

        res.end(content);

    });

});

// Start Server
connectDB().then(() => {

    server.listen(PORT, () => {

        emitter.emit("serverStarted");

    });

});