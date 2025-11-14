import { AppDataSource } from "./data-source";
import dotenv from 'dotenv';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import { userRouter } from "./routes/user.routes";
import { movieRouter } from "./routes/movie.routes";
import "reflect-metadata";
import { errorHandler } from "./middleware/errorHandler";

dotenv.config();

const app = express();

app.use(morgan('tiny'));
 
app.use(cors());
 
app.use(helmet());

app.use(express.json());

app.use(errorHandler);

const PORT = parseInt(`${process.env.PORT || 3000}`);

app.use("/auth", userRouter);
app.use("/api", movieRouter);

app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
    res.status(500).send(error.message);
})

AppDataSource.initialize()
  .then(async () => {
    app.listen(PORT, () => {
      console.log("Server is running on http://localhost:" + PORT);
    });
    console.log("Data Source has been initialized!");
  })
  .catch((error) => console.log(error));
