const http = require("http");

const port = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Task 406 Dockerfile Test</title>
  <style>
    body { font: 16px system-ui, sans-serif; max-width: 720px; margin: 12vh auto; padding: 24px; color: #1f2937; }
    main { border: 1px solid #d1d5db; border-radius: 14px; padding: 28px; }
    code { background: #f3f4f6; padding: 3px 7px; border-radius: 5px; }
    .ok { color: #137547; font-weight: 700; }
  </style>
</head>
<body>
  <main>
    <p class="ok">Application is running</p>
    <h1>Task 406 – Nested Dockerfile</h1>
    <p>This app is intended to be built using <code>docker/Dockerfile</code>.</p>
    <p>Runtime port: <code>${port}</code></p>
    <p>Build verification marker: <code>TASK406_NESTED_DOCKERFILE</code></p>
  </main>
</body>
</html>`);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`TASK406_NESTED_DOCKERFILE: listening on 0.0.0.0:${port}`);
});
