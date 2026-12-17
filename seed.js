import { user,Room,Booking,connection }  from "./models/index.js";
const usersData = [
    { name: 'Mera muhmmaad', password: '123', role: 'instructor' },
    { name: 'Nour omar', password: '456', role: 'admin' },
    { name: 'Rama muhmmad', password: '789', role: 'instructor' }
];

const roomsData = [
    { Roomname: 'Lab 101',Roomtype: 'Computer Lab', capacity: 25, location: 'Building A' },
    { Roomname: 'Lab 102', Roomtype: 'Computer Lab', capacity: 30, location: 'Building A' },
    { Roomname: 'Room 201', Roomtype: 'Classroom', capacity: 40, location: 'Building B' },
    { Roomname: 'Room 202', Roomtype: 'Classroom', capacity: 35, location: 'Building B' },
    { Roomname: 'Lab 103', Roomtype: 'Computer Lab', capacity: 20, location: 'Building A' },
    { Roomname: 'Room 301', Roomtype: 'Classroom', capacity: 50, location: 'Building C' },
    { Roomname: 'Lab 104', Roomtype: 'Computer Lab', capacity: 28, location: 'Building C' },
    { Roomname: 'Room 302', Roomtype: 'Classroom', capacity: 45, location: 'Building C' },
    { Roomname: 'Lab 105', Roomtype: 'Computer Lab', capacity: 22, location: 'Building D' },
    { Roomname: 'Room 401', Roomtype: 'Classroom', capacity: 35, location: 'Building D' }
]; 
let users;
let rooms;
//so we can store the result of the promise.all in the users,rooms variables
connection.authenticate()
.then (() => {
    console.log("Database connected successfully.");
    return connection.sync({ force: true });
})
.then(()=> {
    return Promise.all(usersData.map(userData => user.create(userData)));   
     //promise.all to handle multiple operations together + map to go through each element in the array + creat insert a record into the DB +current user + insert into DB
})
  .then((result) => {
        users = result;
        return Promise.all(roomsData.map((r) => Room.create(r)));
       
    })
  .then((result) => {
        rooms = result;
        const bookingsData = [
            { bookingDate: '2026-12-10', startTime: '09:00', endTime: '11:00', userId: users[0].id, roomId: rooms[0].id },
            { bookingDate: '2026-12-11', startTime: '12:00', endTime: '14:00', userId: users[1].id, roomId: rooms[1].id },
            { bookingDate: '2026-12-12', startTime: '10:00', endTime: '12:00', userId: users[2].id, roomId: rooms[2].id },
            { bookingDate: '2026-12-20', startTime: '09:00', endTime: '10:00', userId: users[0].id, roomId: rooms[3].id },
            { bookingDate: '2026-12-30', startTime: '11:00', endTime: '12:00', userId: users[1].id, roomId: rooms[4].id }
        ];
         return Promise.all(bookingsData.map((b) => Booking.create(b)));
     })
    .then(() => {
        console.log('Sample data added successfully!');
    })
    .catch((err) => {
        console.log('Database error:', err.message);
    });