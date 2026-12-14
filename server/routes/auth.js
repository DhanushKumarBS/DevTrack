import {Router} from 'express';
import rateLimit from 'express-rate-limit';
import {register,login} from '../controllers/auth.js';
import {asyncHandler} from '../utils/http.js';
const router=Router();
router.use(rateLimit({windowMs:15*60*1000,limit:50,standardHeaders:'draft-7',legacyHeaders:false,message:{message:'Too many attempts. Try again later.'}}));
router.post('/register',asyncHandler(register));
router.post('/login',asyncHandler(login));
export default router;
