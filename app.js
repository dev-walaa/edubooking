import express from 'express';
const app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded());
app.use(express.json());











app.listen(3000, () => {
  console.log('Server listening on port 3000');
});