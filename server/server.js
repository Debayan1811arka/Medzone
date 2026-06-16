require('dotenv').config({ path: __dirname + '/.env' });

const app = require('./app');
const connectDB = require('./db.config');

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});