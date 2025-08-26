import express from 'express';
import workRegistrationController from '../Controllers/workRegistrationController.js';
import checkUser from '../Middleware/CheckUser.js';
const userRouter = express.Router();
userRouter.post('/registration/create',checkUser, workRegistrationController.createWorkRegistration )
userRouter.get('/registration/getMyRegistrations',checkUser, workRegistrationController.getMyRegistrations)
userRouter.delete('/registration/delete/:id',checkUser,workRegistrationController.deleteRegistration)
export default userRouter