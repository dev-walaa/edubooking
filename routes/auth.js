import {Router} from 'express';
import * as authController from '../controllers/authController.js';
import {checkLogin} from '../middleware/auth.js';
const router = Router();

router.get('/', authController.home);
router.get('/register', authController.registerForm);
router.post('/register', authController.register);
router.get('/login', authController.loginForm);
//router.post('/login', authController.login);
//router.post('/logout', checkLogin, authController.logout);

export default router;
