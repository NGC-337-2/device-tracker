const Device = require('../models/Device');

// @desc    Get all devices
// @route   GET /api/devices
// @access  Public (or Protected)
const getDevices = async (req, res) => {
    try {
        const { search, type, status } = req.query;
        const query = {};

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { serialNumber: { $regex: search, $options: 'i' } },
            ];
        }

        if (type) {
            query.type = type;
        }

        if (status) {
            query.status = status;
        }

        const devices = await Device.find(query).populate('assignedTo', 'name email');
        res.json(devices);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single device
// @route   GET /api/devices/:id
// @access  Public
const getDeviceById = async (req, res) => {
    try {
        const device = await Device.findById(req.params.id).populate('assignedTo', 'name email');

        if (device) {
            res.json(device);
        } else {
            res.status(404).json({ message: 'Device not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a device
// @route   POST /api/devices
// @access  Private/Admin
const createDevice = async (req, res) => {
    try {
        const { serialNumber, name, type, status, condition, location, purchaseDate, notes } = req.body;

        const deviceExists = await Device.findOne({ serialNumber });

        if (deviceExists) {
            res.status(400).json({ message: 'Device already exists' });
            return;
        }

        const device = await Device.create({
            serialNumber,
            name,
            type,
            status,
            condition,
            location,
            purchaseDate,
            notes,
            qrCode: serialNumber, // Using serial number as QR code data for now
        });

        res.status(201).json(device);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a device
// @route   PUT /api/devices/:id
// @access  Private/Admin
const updateDevice = async (req, res) => {
    try {
        const device = await Device.findById(req.params.id);

        if (device) {
            device.serialNumber = req.body.serialNumber || device.serialNumber;
            device.name = req.body.name || device.name;
            device.type = req.body.type || device.type;
            device.status = req.body.status || device.status;
            device.condition = req.body.condition || device.condition;
            device.location = req.body.location || device.location;
            device.purchaseDate = req.body.purchaseDate || device.purchaseDate;
            device.notes = req.body.notes || device.notes;
            // assignedTo is handled via assignments usually, but allowing manual override if needed
            if (req.body.assignedTo !== undefined) device.assignedTo = req.body.assignedTo;

            const updatedDevice = await device.save();
            res.json(updatedDevice);
        } else {
            res.status(404).json({ message: 'Device not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a device
// @route   DELETE /api/devices/:id
// @access  Private/Admin
const deleteDevice = async (req, res) => {
    try {
        const device = await Device.findById(req.params.id);

        if (device) {
            await device.deleteOne();
            res.json({ message: 'Device removed' });
        } else {
            res.status(404).json({ message: 'Device not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDevices,
    getDeviceById,
    createDevice,
    updateDevice,
    deleteDevice,
};
