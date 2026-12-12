const checkLogin = (req, res, next) => {
    if(req.session.loggedin==null)
        res.redirect('/login');
    else
        next(); }

const checkAdmin= (req, res, next) => {
    if(req.session.role ==='admin')
        next();
    else
        res.status(403).render('error', {message: 'Access Denied'});}

export {checkLogin, checkAdmin};