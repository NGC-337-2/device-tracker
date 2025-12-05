const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
    serialNumber: {
        type: String,
        required: true,
        unique: true,
    },
    name: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ['Laptop', 'Mobile', 'IoT', 'Accessory', 'Other'],
        required: true,
    },
    status: {
        type: String,
        enum: ['Available', 'Assigned', 'Maintenance', 'Retired', 'Lost'],
        default: 'Available',
    },
    condition: {
        type: String,
        enum: ['New', 'Good', 'Fair', 'Poor', 'Damaged'],
        default: 'Good',
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null,
    },
    location: {
        type: String,
    },
    purchaseDate: {
        type: Date,
    },
    notes: {
        type: String,
    },
    qrCode: {
        type: String, // URL or base64 string
    },
}, {
    timestamps: true,
});

const Device = mongoose.model('Device', deviceSchema);

module.exports = Device;
