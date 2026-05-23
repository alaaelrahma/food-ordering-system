const connectOptions = {
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
  maxPoolSize: 5,
};

function createConnectDB(mongoose) {
  mongoose.set("strictQuery", true);

  async function waitForReady(connection, label, timeoutMs = 30000) {
    if (connection.readyState === 1) {
      await connection.db.admin().command({ ping: 1 });
      return;
    }

    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error(`[${label}] MongoDB connection not ready in time`));
      }, timeoutMs);

      connection.once("connected", async () => {
        try {
          await connection.db.admin().command({ ping: 1 });
          clearTimeout(timer);
          resolve();
        } catch (err) {
          clearTimeout(timer);
          reject(err);
        }
      });

      connection.once("error", (err) => {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  return async function connectDB(uri, label = "service") {
    const mongoUri =
      uri || process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/food-ordering";
    const maxAttempts = Number(process.env.MONGO_RETRY_ATTEMPTS) || 8;
    const delayMs = Number(process.env.MONGO_RETRY_DELAY_MS) || 2000;

    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        await mongoose.connect(mongoUri, connectOptions);
        await waitForReady(mongoose.connection, label);
        console.log(`[${label}] MongoDB connected`);
        return mongoose.connection;
      } catch (err) {
        console.warn(`[${label}] MongoDB attempt ${attempt}/${maxAttempts}: ${err.message}`);
        if (mongoose.connection.readyState !== 0) {
          await mongoose.disconnect().catch(() => {});
        }
        if (attempt === maxAttempts) {
          throw new Error(
            `MongoDB unavailable after ${maxAttempts} attempts. Check MONGODB_URI in backend/.env and Atlas Network Access.`
          );
        }
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  };
}

module.exports = createConnectDB;
