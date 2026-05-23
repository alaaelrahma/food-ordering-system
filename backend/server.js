console.log(`
The monolithic server is replaced by microservices.

Run from the backend folder:
  npm run install:services
  npm run dev

This starts: menu (5001), auth (5002), order (5003), contact (5004), gateway (5000).

Ensure MONGODB_URI in backend/.env points to your MongoDB Atlas cluster.
`);
process.exit(0);
