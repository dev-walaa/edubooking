import today, { nowTime } from "./today.js";
import { findSlot } from "./slot.js";

class Validator {
    static ROOM_TYPES = ["Classroom", "Computer Lab"];
    static ROOM_STATUSES = ["available", "unavailable"];


    constructor(data) {
        this._data = data;
    }

    get data() {
        return this._data;
    }

    set data(value) {
       const clean ={};
        for (const key in value || {}) {
            const v = value[key];
            if (typeof v === "string" && !key.toLowerCase().includes("password")) {
                clean[key] = v.trim();
            } else {
                clean[key] = v;
            }
        }
        this._data = clean;
    }

    static isEmpty(value) {
        return value === undefined || value === null || String(value).trim() === "";
    }

    // Create Account 
    static validateRegister({ name, password, confirmPassword }) {
        if (this.isEmpty(name)) {
            return "Username is required.";
        }
        if (this.isEmpty(password)) {
            return "Password is required.";
        }
        if (String(password).length < 3) {
            return "Password must be at least 3 characters.";
        }
        if (password !== confirmPassword) {
            return "Passwords do not match.";
        }
        return null;
    }

    // Checks  Login 
    static validateLogin({ name, password }) {
        if (this.isEmpty(name)) {
            return "Username is required.";
        }
        if (this.isEmpty(password)) {
            return "Password is required.";
        }
        return null;
    }

    // Checks the Book a Room
    static validateBooking({ roomId, bookingDate, slot }) {
        const chosen = findSlot(slot);
        if (this.isEmpty(roomId) || this.isEmpty(bookingDate) || !chosen) {
            return "Please choose a date and one of the available times.";
        }
        if (bookingDate < today()) {
            return "You can't book a date in the past.";
        }
        if (bookingDate === today() && chosen.start <= nowTime()) {
            return "That time has already passed today.";
        }
        return null;
    }

   
    static validateRoom({ Roomname, Roomtype, capacity, location, status }) {
        if (this.isEmpty(Roomname)) {
            return "Room name is required.";
        }
        if (!this.ROOM_TYPES.includes(Roomtype)) {
            return "Please choose a room type.";
        }
        if (!Number.isInteger(Number(capacity)) || Number(capacity) < 1) {
            return "Capacity must be a whole number above 0.";
        }
        if (this.isEmpty(location)) {
            return "Location is required.";
        }
        if (!this.ROOM_STATUSES.includes(status)) {
            return "Please choose a status.";
        }
        return null;
    }
}

export default Validator;