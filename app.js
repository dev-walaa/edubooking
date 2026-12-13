import express from 'express';
import logger from './middleware/logger.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import roomRoutes from "./routes/rooms.js";
import apiRoutes from "./routes/api.js";
import bookingRoutes from "./routes/booking.js";
import cookieParser from 'cookie-parser';
import session from 'express-session';
import adminRoutes from "./routes/admin.js";
import {connection} from "./models/index.js";
import { checkLogin, checkAdmin } from './middleware/auth.js';
import authRoutes from './routes/auth.js';
import today from './utils/today.js';
import instructorRoutes from "./routes/instructor.js";
const app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded());
app.use(express.json());
app.use(express.static("public"));
app.use(cookieParser());
app.use(session({
  secret: 'eduBooking-secret-key',
  resave: false,
  saveUninitialized: false ,
  cookie: { 
    maxAge: 1000 * 60 * 60 ,
    httpOnly: true,
   }
}));
app.use(logger);

const setLocals = (req, res, next) => {
   res.locals.username = req.session.username;
   res.locals.role = req.session.role;
   if (req.session.loggedin) {
    res.locals.user= { id: req.session.userId,
     name: req.session.username, role: req.session.role }
    }
    else { res.locals.user = null }
    res.locals.today = today();
    res.locals.isAdmin = req.session.role === 'admin';
  next(); }
  app.use(setLocals);



// Routes

app.use("/rooms", roomRoutes);
app.use("/api", apiRoutes);
app.use("/bookings",checkLogin, bookingRoutes); 
app.use('/admin', checkLogin, checkAdmin,adminRoutes);
app.use("/instructor", checkLogin, instructorRoutes);
app.use('/', authRoutes); 

// Error handling middleware
app.use(notFound);
app.use(errorHandler);
connection.sync().then(() => {
  app.listen(3000, () => {
    console.log('Server listening on port 3000');
  });
}).catch((err) => {
  console.error('Unable to connect to the database:', err);
});
