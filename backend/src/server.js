import app from "./app.js";
const PORT = process.env.PORT || 3000;

// this file starts the server
// listening to the server
// db connection will be done here in future

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} ✅`);
});