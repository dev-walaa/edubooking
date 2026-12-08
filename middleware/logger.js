export default (req, res, next) => {
    console.log('Request Type:', req.method , 'Path:', req.path , 
        'Time:', new Date().toLocaleTimeString());
    next();
  }