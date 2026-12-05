import { Router } from 'express';
import multer from 'multer';
import { insuranceController } from './insurance.controller.js';
import { authMiddleware, adminGuard, validate, deleteGuard } from '../../middlewares/index.js';
import { createInsuranceSchema, updateInsuranceSchema } from './insurance.dto.js';

const router = Router();
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024, files: 1, parts: 2 },
});

// Admin routes for insurances
router.get(
    '/',
    authMiddleware,
    adminGuard,
    insuranceController.getInsurances
);

// Get insurance stats
router.get(
    '/stats',
    authMiddleware,
    adminGuard,
    insuranceController.getInsuranceStats
);

// Create insurance
router.post(
    '/',
    authMiddleware,
    adminGuard,
    validate(createInsuranceSchema),
    insuranceController.createInsurance
);

// Update insurance
router.put(
    '/:id',
    authMiddleware,
    adminGuard,
    validate(updateInsuranceSchema),
    insuranceController.updateInsurance
);

// Delete insurance
router.delete(
    '/:id',
    authMiddleware,
    adminGuard,
    deleteGuard,
    insuranceController.deleteInsurance
);

// Export insurances
router.get(
    '/export',
    authMiddleware,
    adminGuard,
    insuranceController.exportInsurances
);

// Import insurances
router.post(
    '/import',
    authMiddleware,
    adminGuard,
    upload.single('file'),
    insuranceController.importInsurances
);

// Search clients (for autocomplete)
router.get(
    '/clients/search',
    authMiddleware,
    adminGuard,
    insuranceController.searchClients
);

// Renew insurance
router.post(
    '/:id/renew',
    authMiddleware,
    adminGuard,
    insuranceController.renew
);

export const adminInsuranceRouter = router;
