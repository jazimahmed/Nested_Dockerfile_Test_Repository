# Task 406 – Nested Dockerfile test

This repository is a minimal deployment test fixture.

## Repository layout

```text
.
├── docker/
│   └── Dockerfile
├── package.json
├── server.js
└── README.md
```

There is deliberately **no Dockerfile at the repository root**.

## Expected test configuration

- Build method: Dockerfile
- Dockerfile path: `docker/Dockerfile`
- Build context: repository root (`.`)
- Application port: `3000`

The app serves a simple page and prints this marker in the build/runtime logs:

`TASK406_NESTED_DOCKERFILE`

Use the Add popup to record what Selfhost.dev detects before selecting the Dockerfile build. Then compare the selected path and build logs with the expected path above.
