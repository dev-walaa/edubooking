import express from 'express';
import logger from './middleware/logger.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import roomRoutes from "./routes/rooms.js";
import apiRoutes from "./routes/api.js";
import bookingRoutes from "./routes/booking.js";
const app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded());
app.use(express.json());
app.use(logger);



// Routes

app.use("/rooms", roomRoutes);
app.use("/api", apiRoutes);
app.use("/bookings", bookingRoutes); 

app.use(notFound);
app.use(errorHandler);

              






// Error handling middleware
app.use(notFound);
app.use(errorHandler);
app.listen(3000, () => {
  console.log('Server listening on port 3000');
});
