export function notFound(req, res , next) {
  res.status(404).render('error', {message: 'Page Not Found'});}

  export function errorHandler(err, req, res, next) {
    console.log(err);
    res.status(500).render('error', {message: 'Server Error'});
  }