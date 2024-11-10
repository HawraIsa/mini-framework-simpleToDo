const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8000;

const MIME_TYPES = {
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
    if (url.startsWith("/src")) {
        paths = [SRC_PATH, url];
    }
    const isIndex = url.endsWith("/");
    if (isIndex) paths.push("index"); // accessing the index
    let filePath = path.join(...paths);
    const isPage = !url.split("/").at(-1).includes(".");
    if (isPage) filePath = path.join(STATIC_PATH, "layout.html") // accessing a page
    const pathTraversal = !filePath.startsWith(STATIC_PATH) && !filePath.startsWith(SRC_PATH);
    const exists = await fs.promises.access(filePath).then(...toBool);
    const found = !pathTraversal && exists;
    const streamPath = found ? filePath : STATIC_PATH + "/404.html";
    const ext = path.extname(streamPath).substring(1).toLowerCase();
    const stream = fs.createReadStream(streamPath);
    return { found, ext, stream };
};

http
    .createServer(async (req, res) => {
        const file = await prepareFile(req.url);
        const statusCode = file.found ? 200 : 404;
        const mimeType = MIME_TYPES[file.ext] || MIME_TYPES.default;
        res.writeHead(statusCode, { "Content-Type": mimeType });
        file.stream.pipe(res);
        console.log(`${req.method} ${req.url} ${statusCode}`);
    })
    .listen(PORT);

console.log(`Server running at http://127.0.0.1:${PORT}/`);
