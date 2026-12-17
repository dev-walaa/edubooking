# edubooking

College room and lab booking system(6)

IS345 Web Application Development 2

## Team

| Name | ID | Role |
|---|---|---|
| Mera Muhammad Sanusi | 4555680 | Database, models, seed data |
| Ohood Mualla Aljohni | 4554751 | Routes, controllers, CRUD, API |
| Walaa Musallam Aljohani | 4550791 | Authentication, sessions, cookies, middleware |
| Raghad Abdullah Aljohani | 4453435 | Views, forms, Validator class |

## How to run

1- New Terminal:

```
cmd
npm install
node seed.js
npm start
```

2- Then open http://localhost:3000

## Test accounts

User account:
- username: "Mera muhmmaad"
- password: "123"

Admin account:
- username: "Nour omar"
- password: "456"

## Requirements checklist

| Requirement | File | Line |
|---|---|---|
| Every file uses import/export | all folders | all files |
| Class with constructor | utils/Validator.js | 4,9-11|
| Getter / setter | utils/Validator.js |getter 13-15, setter 17-28 |
| Validator object used (new Validator, v.data) | controllers/authController.js |13-15,26-28|
| Arrow functions | middleware/auth.js |1,7|
| "type": "module" | package.json |15 |
| Two scripts:start and dev | package.json |7,8|
| At least 12 routes (total = 20, 12 GET 8 POST) | routes/ |auth.js: 6, rooms.js: 6, booking.js: 3, api.js: 3, admin.js: 1, instructor.js: 1 |
| At least 2 routes with parameters (total = 6) | routes/ | rooms.js: 10-12, booking.js: 8, api.js: 7-8 |
| Routes split into files with express.Router() | routes/, app.js |rooms.js: 1, 5 , app.js: 49-54 |
| MVC folders | models/ views/ controllers/ routes/ | all files in the folder |
| Route calls controller, controller uses model | routes/rooms.js, controllers/roomController.js | 7-12 , 9-13 |
| Used req.params | controllers/roomController.js | 40,52,56,65,72 |
| Used req.body | controllers/authController.js |13 , 26 |
| Used req.query | controllers/roomController.js | 8 |
| Used res.render | controllers/authController.js |4,7,10,17,21,30,35 |
| Used res.redirect | controllers/authController.js |20,47,48,54 |
| res.status | middleware/auth.js & errorHandler|11 , 2,6 |
| res.json (API route) | controllers/apiController.js | 11,19,20,27,36 |
| res.set (header) | controllers/apiController.js | 10 |
| At least 6 views (total = 9) | views/ | 9 files |
| <%= %> output | views/adminpage.ejs |36 |
| Loop in EJS | views/rooms.ejs |36-72 |
| Condition in EJS (Logout only for logged in users) | views/partials/header.ejs |7-15 |
| Header and footer partials | views/rooms.ejs |10 ,76 |
| Built-in middleware | app.js |17-19 |
| App_level:Logger (method, path, time) | middleware/logger.js |1-5|
| Router_level:checkLogin & checkAdmin | middleware/auth.js |1-5 ,7-11|
| Third-party:cookie-parser & express-session | app.js |20-29 |
| Error handler and 404 page | middleware/errorHandler.js |1-7 |
| 3 models with connection.define | models/ |3 files:users,rooms,booking  |
| belongsTo with foreignKey | models/index.js |belongsTo:6,9 foreignkey:5-8 |
| hasMany | models/index.js |5-8|
| create, findAll, findOne, update, destroy | controllers/roomController.js | 32 , 13 , 40 , 56 , 72 |
| Errors handled with .catch | controllers/roomController.js  | 17 , 36 , 45 , 61 , 77 |
| Errors handled with .catch | seed.js  | 51-53 |
| Seed data (18 records) | seed.js |user:1-6 , rooms:8-18 , booking:39-44 |
| Register | controllers/authController.js |12-24 |
| Login stores loggedin, username, role in session | controllers/authController.js |25-50 |
| Logout with req.session.destroy() | controllers/authController.js |52-54 |
| Session (secret, resave, saveUninitialized, maxAge, httpOnly)| app.js |21-27 |
| res.cookie with maxAge | controllers/authController.js |43 |
| req.cookies | controllers/authController.js |10 |
| res.clearCookie | controllers/authController.js |44 |
| Cookie shows saved username on login page | views/loginPage.ejs |26,36 |
| Prevent overlapping bookings | controllers/bookingController.js | 39-51 |
| Admin dashboard | controllers/adminController.js | 4-18 |

