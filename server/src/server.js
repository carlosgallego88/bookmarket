require('dotenv').config();

const app =
  require('./app');

const PORT =
  process.env.PORT || 3001;

if (!process.env.JWT_SECRET) {
  console.error(
    'JWT_SECRET is not defined in the environment variables.'
  );

  process.exit(1);
}

app.listen(
  PORT,
  () => {
    console.log(
      `BookMarket server running on port ${PORT}`
    );
  }
);