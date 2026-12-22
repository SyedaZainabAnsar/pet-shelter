// Starts the server. Run with: npm run dev
require('dotenv').config(); // load secrets from .env (must be first)
const app = require('./app');

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
