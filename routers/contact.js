import express from 'express';
import { CreateContact, deleteContact, getAll, getById, updateContact } from '../controllers/contact.js';

import { isAuth } from '../middlewares/Auth.js';

const router=express.Router();

router.post('/createContact',isAuth,CreateContact)

router.get('/',getAll)


router.get('/:id',getById)

router.put('/:id',isAuth,updateContact)

router.delete('/:id',isAuth,deleteContact)

export default router

















