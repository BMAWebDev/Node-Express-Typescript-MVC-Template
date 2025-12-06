// This auto-handles env file just by importing, using .env file name.
// If changing file name or location, import config and pass the options in the function call.
import 'dotenv/config';

// Bring up the app and start it
import app from './src/init';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
