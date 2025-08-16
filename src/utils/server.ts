import type { Express } from "express";

const startServer = (app: Express, port: number) => {
    const server = app.listen(port, "0.0.0.0", () =>
        console.log(`server is listening on port ${port}`)
    );

    server.on("error", (err) => {
        // @ts-expect-error
        if (err?.code == "EADDRINUSE") {
            console.log(`\nPort ${port} is in use, trying port ${port + 1}...`);
            return startServer(app, port + 1); // Try the next port
        }
        return console.error("Server error:", err);
    });
};
export default startServer;
