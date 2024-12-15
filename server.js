const http = require("http"); // import http module
const fs = require("fs"); // import file system module
const path = require("path"); // import path module

const PORT = 8000; // default port for the server

const MIME_TYPES = { // supported file MIME types
    default: "application/octet-stream",
    html: "text/html; charset=UTF-8",
    js: "application/javascript",
    mjs: "application/javascript",
    css: "text/css",
    png: "image/png",
    jpg: "image/jpg",
    gif: "image/gif",
    ico: "image/x-icon",
    svg: "image/svg+xml",
};

const STATIC_PATH = path.join(process.cwd(), "./app"); // path for static files
const SRC_PATH = path.join(process.cwd()); // path for source files

const toBool = [() => true, () => false]; // Array for converting access check to boolean

// Prepare file path, checks, and creates file stream
const prepareFile = async (url) => {
    let paths = [STATIC_PATH, url]; // default path
    if (url.startsWith("/src") || url.startsWith("/assets")) { // for the framework calls or assets such as images
        paths = [SRC_PATH, url];
    }

    let filePath = path.join(...paths); // joins path elements
    const isPage = !url.split("/").at(-1).includes("."); // check if its a page or file request
    if (isPage) filePath = path.join(STATIC_PATH, "layout.html") // load the base layout for all pages

    const pathTraversal = !filePath.startsWith(STATIC_PATH) && !filePath.startsWith(SRC_PATH); // security check
    const exists = await fs.promises.access(filePath).then(...toBool); // check if file exist
    const found = !pathTraversal && exists; // set found if valid
    const streamPath = found ? filePath : STATIC_PATH + "/layout.html"; // use layout if not found
    const ext = path.extname(streamPath).substring(1).toLowerCase(); // get file extension
    const stream = fs.createReadStream(streamPath); // create file stream
    return { found, ext, stream }; // return file details
};

http
    .createServer(async (req, res) => { // create http server
        const file = await prepareFile(req.url); // get file details
        const statusCode = file.found ? 200 : 404; // check if the file is found return 200 and return 404 if it's not found
        const mimeType = MIME_TYPES[file.ext] || MIME_TYPES.default; // check file MIME type
        res.writeHead(statusCode, { "Content-Type": mimeType }); // set headers
        file.stream.pipe(res); // send the file content to the requester (pipe file to response)
        console.log(`${req.method} ${req.url} ${statusCode}`); // log request
    })
    .listen(PORT); // start server on port

console.log(
    ` __       _______ .___  ___.   ______   .__   __.        __       _______.
|  |     |   ____||   \\/   |  /  __  \\  |  \\ |  |       |  |     /       |
|  |     |  |__   |  \\  /  | |  |  |  | |   \\|  |       |  |    |   (----\`
|  |     |   __|  |  |\\/|  | |  |  |  | |  . \`  | .--.  |  |     \\   \\    
|  \`----.|  |____ |  |  |  | |  \`--'  | |  |\\   | |  \`--'  | .----)   |   
|_______||_______||__|  |__|  \\______/  |__| \\__|  \\______/  |_______/    
                                                                          `
);
console.log(`Server running at http://127.0.0.1:${PORT}/`); // log server start
