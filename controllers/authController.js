import {user} from '../models/index.js';    
export const home = (req, res) => {
    res.render('home');
}   
export const registerForm = (req, res) => {
    res.render('registerPage');
}
export const loginForm = (req, res) => {
    res.render('loginPage');
}   
export const register = (req, res, next) => {
    const {name, password} = req.body;
    user.create({name, password})
    .then(() => res.redirect('/login'))
    .catch(() => res.render('registerPage', {error: 
        'Username already taken'}));
}