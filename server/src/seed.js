const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Device = require('./models/Device');
const Assignment = require('./models/Assignment');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        try { await User.collection.drop(); } catch (e) { console.log('User collection not found, skipping drop...'); }
        try { await Device.collection.drop(); } catch (e) { console.log('Device collection not found, skipping drop...'); }
        try { await Assignment.collection.drop(); } catch (e) { console.log('Assignment collection not found, skipping drop...'); }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        const users = await User.insertMany([
            {
                name: 'Admin User',
                email: 'admin@techverse.com',
                password: hashedPassword,
                role: 'admin',
                department: 'IT',
            },
            {
                name: 'John Doe',
                email: 'john@techverse.com',
                password: hashedPassword,
                role: 'user',
                department: 'Engineering',
            },
            {
                name: 'Jane Smith',
                email: 'jane@techverse.com',
                password: hashedPassword,
                role: 'user',
                department: 'QA',
            },
        ]);

        const admin = users[0]._id;
        const user1 = users[1]._id;

        const devices = await Device.insertMany([
            {
                serialNumber: 'LAP-2024-001',
                name: 'MacBook Pro M1',
                type: 'Laptop',
                status: 'Available',
                condition: 'Good',
                location: 'IT Storage',
                purchaseDate: new Date('2024-01-15'),
                qrCode: 'LAP-2024-001',
            },
            {
                serialNumber: 'MOB-2024-001',
                name: 'Pixel 7',
                type: 'Mobile',
                status: 'Available',
                condition: 'Good',
                location: 'QA Lab',
                purchaseDate: new Date('2024-02-10'),
                qrCode: 'MOB-2024-001',
            },
            {
                serialNumber: 'IOT-2024-001',
                name: 'Raspberry Pi 4',
                type: 'IoT',
                status: 'Maintenance',
                condition: 'Fair',
                location: 'Dev Lab',
                purchaseDate: new Date('2023-11-05'),
                qrCode: 'IOT-2024-001',
            },
            {
                serialNumber: 'LAP-2024-002',
                name: 'Dell XPS 15',
                type: 'Laptop',
                status: 'Assigned',
                condition: 'Good',
                assignedTo: user1,
                location: 'Remote',
                purchaseDate: new Date('2024-01-20'),
                qrCode: 'LAP-2024-002',
            },
        ]);

        // Create an assignment for the Dell XPS
        await Assignment.create({
            device: devices[3]._id,
            user: user1,
            assignedBy: admin,
            assignedDate: new Date(),
            expectedReturnDate: new Date(new Date().setDate(new Date().getDate() + 30)), // 30 days from now
            status: 'Active',
        });

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
