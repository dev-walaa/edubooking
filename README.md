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

| Every file uses import/export | all files | all files |

| Class with constructor | utils/Validator.js | |

| Getter / setter | utils/Validator.js | |

| Validator object used (new Validator, v.data) | controllers/authController.js |14-15,26-28|

| Arrow functions | middleware/auth.js |1,7|

| "type": "module" | package.json |15 |

| Two scripts:start and dev | package.json |7,8|

| At least 12 routes (total = 20, 12 GET 8 POST) | routes/ | |

| At least 2 routes with parameters (total = 6) | routes/rooms.js | 10-12 , 8 , 7-8 |

| Routes split into files with express.Router() | routes/, app.js | |

| MVC folders | models/ views/ controllers/ routes/ | all files in the folder |

| Route calls controller, controller uses model | routes/rooms.js, controllers/roomController.js | 7-12 , 9-13 |

| req.params | controllers/roomController.js | 33 , 48 , 56 , 63 |

| req.body | controllers/authController.js | |

| req.query | controllers/roomController.js | 6 |

| res.render | controllers/authController.js | |

| res.redirect | controllers/authController.js | |

| res.status | middleware/auth.js | |

| res.json (API route) | controllers/apiController.js | 10 , 19 , 34 |

| res.set (header) | controllers/apiController.js | 9 |

| At least 6 views (total = 9) | views/ | |

| <%= %> output | views/adminpage.ejs | |

| Loop in EJS | views/rooms.ejs | |

| Condition in EJS (Logout only for logged in users) | views/partials/header.ejs | |

| Header and footer partials | views/partials/ | |

| Built-in middleware | app.js | |

| Logger (method, path, time) | middleware/logger.js | |

| checkLogin and checkAdmin | middleware/auth.js | |

| cookie-parser and express-session | app.js | |

| Error handler and 404 page | middleware/errorHandler.js | |

| 3 models with connection.define | models/ |3 files:users,rooms,booking  |

| belongsTo with foreignKey | models/index.js |belongsTo:6,9 foreignkey:5-8 |

| hasMany | models/index.js |5-8|

| create, findAll, findOne, update, destroy | controllers/roomController.js | 26 , 9 , 33 , 48 , 63 |

| Errors handled with .catch | controllers/roomController.js  | 13 , 30 , 38 , 53 , 68 |

| Errors handled with .catch | models/seed.js  | 51-53 |

| Seed data (18 records) | seed.js |user:1-6 , rooms:8-18 , booking:39-44 |

| Register | controllers/authController.js | |

| Login stores loggedin, username, role in session | controllers/authController.js | |

| Logout with req.session.destroy() | controllers/authController.js | |

| Session settings (secret, resave, saveUninitialized, maxAge, httpOnly) | app.js | |

| res.cookie with maxAge | controllers/authController.js | |

| req.cookies | controllers/authController.js | |

| res.clearCookie | controllers/authController.js | |

| Cookie shows saved username on login page | views/loginPage.ejs | |

| Prevent overlapping bookings | controllers/bookingController.js | 35-47 |

| Admin dashboard | controllers/adminController.js | 4-18 |

