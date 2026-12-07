export function notFound(req, res , next) {
  res.status(404).send("page not found");}

  export function errorHandler(err, req, res, next) {
    console.log(err);
    res.status(500).send("Server Error");
  }