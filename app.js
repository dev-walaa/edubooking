import express from 'express';
const app = express();
app.set('view engine', 'ejs');











app.listen(3000, () => {
  console.log('Server listening on port 3000');
});