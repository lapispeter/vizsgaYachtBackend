import Router from 'express'
import BerlesController from "../controllers/berlesController.js";

const router = Router()

import AuthController from '../controllers/authController.js';
import UserController from '../controllers/userController.js';
import verifyToken from '../middleware/authjwt.js';
 
router.post('/register', AuthController.register)
router.post('/login', AuthController.login)
router.get('/users', [verifyToken], UserController.index)
router.get('/users/:id', [verifyToken], UserController.show)
router.put('/users/:id/password', [verifyToken], UserController.updatePassword)


router.get("/berlesek", BerlesController.index);
router.get("/berlesek/:id", BerlesController.show);
router.post("/berlesek", BerlesController.store);
router.delete("/berlesek/:id", BerlesController.destroy);



export default router
