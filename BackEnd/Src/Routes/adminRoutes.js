import isAdmin from '../Middleware/IsAdmin.js';
import workShiftController from '../Controllers/workShiftController.js';
import workController from '../Controllers/WorkController.js';
import workRegistrationController from '../Controllers/workRegistrationController.js';
import express from "express";
import multer from 'multer';
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'Src/uploads'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage }); 
const adminRouter = express.Router();
adminRouter.post("/workshift/assign", isAdmin, workShiftController.AssignShift);
adminRouter.delete("/workshift/delete", isAdmin, workShiftController.DeleteAssign);
adminRouter.post("/work/update", isAdmin, upload.single('image'), workController.UpdateWork);
adminRouter.delete("/work/delete/:id", isAdmin, workController.DeleteWork);
adminRouter.get("/registration/getAll",isAdmin,workRegistrationController.getall)
adminRouter.put("/registration/:id/approve",isAdmin,workRegistrationController.approveRegistration)
export default adminRouter;