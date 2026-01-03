import express, { Request, Response }  from 'express';
import {myDB} from './Utils/ConnectDB';
import { authRouter } from './Routers/Authentication/AuthenticationRouter';
import { studentRouter } from './Routers/Student/StudentRouter';
import { teacherRouter } from './Routers/Teacher/TeachrRouter';

const app = express();

app.use(express.json());
myDB.getDB();

app.use('/auth', authRouter);
app.use('/student', studentRouter);
app.use('/teacher', teacherRouter);

app.use((err: Error, req: Request , res: Response, next: any) => {
    res.status(500).send(err);
});

export default app;
