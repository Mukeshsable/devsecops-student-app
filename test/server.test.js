const test = require("node:test");
const assert = require("node:assert");
const app = require("../src/server");

test("Home endpoint returns welcome message", async () => {

    const server = app.listen(0);

    try {
        const address = server.address();

        const response = await fetch(
            `http://127.0.0.1:${address.port}/`
        );

        const body = await response.text();

        assert.strictEqual(response.status, 200);

        assert.strictEqual(
            body,
            "Welcome to DevSecOps Student Application!"
        );

    } finally {
        await new Promise((resolve, reject) => {
            server.close((error) => {
                if (error) reject(error);
                else resolve();
            });
        });
    }
});
