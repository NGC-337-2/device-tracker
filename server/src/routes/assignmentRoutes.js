const express = require('express');
const router = express.Router();
const {
    createAssignment,
    getMyAssignments,
    returnDevice,
    getAllAssignments,
} = require('../controllers/assignmentController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').post(protect, createAssignment).get(protect, admin, getAllAssignments);
router.route('/my').get(protect, getMyAssignments);
router.route('/:id/return').put(protect, returnDevice);

module.exports = router;
