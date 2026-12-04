import { Router } from 'express';
import { trainRouter } from '../modules/train/train.route.ts';
import availabilityRouter from '../modules/availability/avaailability.route.ts';
import { paymentRouter } from '../modules/payment/payment.routes.ts';

const router = Router();

router.use('/trains', trainRouter);
router.use('/payments', paymentRouter);
router.use('/availbility', availabilityRouter);

export default router;
