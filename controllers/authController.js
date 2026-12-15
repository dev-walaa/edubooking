import {user} from '../models/index.js';   
import Validator from '../utils/Validator.js';
export const home = (req, res) => {
    res.render('home');
}   
export const registerForm = (req, res) => {
    res.render('registerPage');
}
export const loginForm = (req, res) => {
    res.render('loginPage', { savedName: req.cookies.savedName })
}   
export const register = (req, res, next) => {
    const v = new Validator(req.body);
    const {name, password} = v.data;
    const error = Validator.validateRegister(v.data);
    if (error) {
        return res.render('registerPage', { error });
    }
    user.create({name, password})
    .then(() => res.redirect('/login'))
    .catch(() => res.render('registerPage', {error: 
        'Username already taken'}));
        
}
export const login = (req, res, next) => {
    const v = new Validator(req.body);
    const {name, password} = v.data;
    const error = Validator.validateLogin(v.data);
    if (error) {
        return res.render('loginPage', { error, savedName: name });
    }
    user.findOne({where: {name}})
    .then((foundUser) => {
        if (!foundUser || foundUser.password !== password) {
            return res.render('loginPage', {error: 'Invalid username or password',savedName:name});
        }
        else {
        req.session.loggedin = true;
        req.session.username = foundUser.name;
        req.session.role = foundUser.role;
        req.session.userId = foundUser.id;
        if (req.body.remember) {
           res.cookie('savedName', foundUser.name, { maxAge: 1000 * 60 * 60 * 24 * 7, httpOnly: true }); 
        } else res.clearCookie('savedName');

        if (foundUser.role === 'admin') {
            res.redirect('/admin');
        } else res.redirect('/instructor');
       } })
    .catch((err) => next(err));
} 
export const logout = (req, res) => {
    req.session.destroy();
    res.redirect('/login');}