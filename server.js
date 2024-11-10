const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8000; // default port for the server

const MIME_TYPES = { // supported file types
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

const STATIC_PATH = path.join(process.cwd(), "./app");
const SRC_PATH = path.join(process.cwd());

const toBool = [() => true, () => false];

const prepareFile = async (url) => {
    let paths = [STATIC_PATH, url];
    if (url.startsWith("/src") || url.startsWith("/assets")) { // for the framework calls or assets such as images
        paths = [SRC_PATH, url];
    }
    // const isIndex = url.endsWith("/");
    // if (isIndex) paths.push("index"); // accessing the index
    let filePath = path.join(...paths);
    const isPage = !url.split("/").at(-1).includes("."); // check if accessing page or a specific file
    if (isPage) filePath = path.join(STATIC_PATH, "layout.html") // load the base layout for all pages
    const pathTraversal = !filePath.startsWith(STATIC_PATH) && !filePath.startsWith(SRC_PATH);
    const exists = await fs.promises.access(filePath).then(...toBool);
    const found = !pathTraversal && exists;
    const streamPath = found ? filePath : STATIC_PATH + "/layout.html";
    const ext = path.extname(streamPath).substring(1).toLowerCase();
    const stream = fs.createReadStream(streamPath);
    return { found, ext, stream };
};

http
    .createServer(async (req, res) => {
        const file = await prepareFile(req.url);
        const statusCode = file.found ? 200 : 404; // check if the file is found and return 404 if it's not found
        const mimeType = MIME_TYPES[file.ext] || MIME_TYPES.default; // check the file type
        res.writeHead(statusCode, { "Content-Type": mimeType });
        file.stream.pipe(res); // send the file content to the requester
        console.log(`${req.method} ${req.url} ${statusCode}`);
    })
    .listen(PORT);

console.log(`Server running at http://127.0.0.1:${PORT}/`);
