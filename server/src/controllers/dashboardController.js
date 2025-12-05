const Device = require('../models/Device');
const Assignment = require('../models/Assignment');
const User = require('../models/User');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res) => {
    try {
        const totalDevices = await Device.countDocuments();
        const availableDevices = await Device.countDocuments({ status: 'Available' });
        const assignedDevices = await Device.countDocuments({ status: 'Assigned' });
        const maintenanceDevices = await Device.countDocuments({ status: 'Maintenance' });
        const totalUsers = await User.countDocuments();

        // Calculate overdue (assignments that are Active and expectedReturnDate < now)
        const overdueAssignments = await Assignment.countDocuments({
            status: 'Active',
            expectedReturnDate: { $lt: new Date() },
        });

        // Pending requests
        const pendingRequests = await Assignment.countDocuments({
            status: 'Pending',
        });

        // Device type distribution
        const devicesByType = await Device.aggregate([
            {
                $group: {
                    _id: '$type',
                    count: { $sum: 1 }
                }
            }
        ]);

        // Recent activity (last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const recentAssignments = await Assignment.countDocuments({
            createdAt: { $gte: sevenDaysAgo }
        });

        const recentReturns = await Assignment.countDocuments({
            status: 'Returned',
            updatedAt: { $gte: sevenDaysAgo }
        });

        res.json({
            totalDevices,
            availableDevices,
            assignedDevices,
            maintenanceDevices,
            overdueAssignments,
            pendingRequests,
            totalUsers,
            devicesByType,
            recentActivity: {
                assignments: recentAssignments,
                returns: recentReturns
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get activity timeline
// @route   GET /api/dashboard/activity
// @access  Private
const getActivityTimeline = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;

        const recentAssignments = await Assignment.find()
            .populate('userId', 'name email')
            .populate('deviceId', 'name type')
            .sort({ createdAt: -1 })
            .limit(limit);

        const activities = recentAssignments.map(assignment => ({
            id: assignment._id,
            user: assignment.userId?.name || 'Unknown User',
            action: assignment.status === 'Active' ? 'requested' :
                assignment.status === 'Returned' ? 'returned' : 'assigned',
            device: assignment.deviceId?.name || 'Unknown Device',
            time: assignment.createdAt,
            status: assignment.status
        }));

        res.json(activities);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getDashboardStats, getActivityTimeline };

