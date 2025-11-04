export const config = {
  mongodb: {
    // Use env var if provided; otherwise leave empty to use in-memory storage
    connectionString: process.env.MONGODB_URI || "",
    database: process.env.MONGODB_DB || "sketchboard",
    // Options passed to MongoClient; keep minimal defaults for local dev
    options: {
      // You can add MongoClientOptions here if needed
    } as any,
  },
};

export default config;