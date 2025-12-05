const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
    device: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Device',
        required: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    assignedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    assignedDate: {
        type: Date,
        default: Date.now,
    },
    expectedReturnDate: {
        type: Date,
        required: true,
    },
    returnedDate: {
        type: Date,
    },
    status: {
        type: String,
        enum: ['Active', 'Returned', 'Overdue'],
        default: 'Active',
    },
    returnCondition: {
        type: String,
        enum: ['New', 'Good', 'Fair', 'Poor', 'Damaged'],
    },
    returnNotes: {
        type: String,
    },
}, {
    timestamps: true,
});

const Assignment = mongoose.model('Assignment', assignmentSchema);

module.exports = Assignment;
