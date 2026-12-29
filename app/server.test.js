
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const app = require("./server");
const packageInfo = require("./package.json");

let server;
let baseURL;

before(async () => {
    await new Promise((resolve, reject) => {
        server = app.listen(0, "127.0.0.1", resolve);
        server.once("error", reject);
    });

    baseURL = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    if (server) {
        await new Promise((resolve, reject) => {
            server.close(error => {
                if (error) reject(error);
                else resolve();
            });
        });
    }
});

test("Health endpoint returns HTTP 200", async () => {
    const response = await fetch(`${baseURL}/health`);
    assert.equal(response.status, 200);
});

test("Application status is healthy", async () => {
    const response = await fetch(`${baseURL}/health`);
    const data = await response.json();

    assert.equal(data.status, "healthy");
});

test("Application information API works", async () => {
    const response = await fetch(`${baseURL}/api/info`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.status, "running");
});

test("Application version matches package.json", async () => {
    const response = await fetch(`${baseURL}/api/info`);
    const data = await response.json();

    assert.equal(data.version, packageInfo.version);
});

test("Dashboard frontend loads successfully", async () => {
    const response = await fetch(baseURL);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.ok(html.includes("DevOps Deployment Dashboard"));
});

test("Invalid endpoint returns HTTP 404", async () => {
    const response = await fetch(`${baseURL}/invalid`);
    assert.equal(response.status, 404);
});
