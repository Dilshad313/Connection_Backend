import { Router } from "express";

import * as rh from './reqhandler.js'

const router = Router();

router.route('/adduser').post(rh.addUser);
router.route('/login').post(rh.login);

router.route('/add').post(rh.AddData);
router.route('/getdata').get(rh.getData)
router.route('/getdata/:id').get(rh.getDataById)
router.route('/update/:id').put(rh.updateData)
router.route('/delete/:id').delete(rh.daleteData)

export default router;

