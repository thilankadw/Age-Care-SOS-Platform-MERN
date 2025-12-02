const Emergency = require("../models/emergency");
const User = require("../models/user")
const {sendEmail} = require('../utils/sendmail')

exports.AddEmergency = async (req, res) => {
    try {
        const { message, user, category, location } = req.body;  

        if (!user) {
            return res.status(400).json({ message: "User not found." });
        }

        if (!user.user._id) {
            return res.status(400).json({ message: "User ID is not found." });
        }

        const userId = user.user._id;

        if (!location || !location.latitude || !location.longitude) {
            return res.status(400).json({ message: "Location data is required." });
        }

        const emergency = new Emergency({
            userId,
            message,
            category,
            status: "pending",
            helper: null,
            location: {
                type: "Point",
                coordinates: [location.longitude, location.latitude],  
            },
        });

        await emergency.save();

        return res.status(200).json({
            message: "Emergency added successfully.",
            emergency: {
                userId: emergency.userId,
                message: emergency.message,
                category: emergency.category,
                status: emergency.status,
                helper: emergency.helper,
                location: emergency.location,  
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: error.message || "An error occurred." });
    }
};

exports.AcceptRequest = async (req, res) => {
    try {
        const { user } = req.body;
        const { emergencyId } = req.params;
        
        if (!emergencyId) {
            return res.status(400).json({ message: "Emergency id is required." });
        }

        if (!user) {
            return res.status(400).json({ message: "User not found." });
        }

        if (!user.user._id) {
            return res.status(400).json({ message: "User ID is not found." });
        }

        const helper = user.user._id;

        const ongoingEmergency = await Emergency.findOne({
            helper: helper,
            status: { $ne: "completed" } 
        });

        if (ongoingEmergency) {
            console.log('------')
            return res.status(400).json({ message: "You have already accepted another emergency. Please complete it before accepting a new one." });
        }

        const emergency = await Emergency.findById(emergencyId);

        if (!emergency) {
            return res.status(400).json({ message: "Emergency request not found. Invalid ID." });
        }

        emergency.helper = helper;
        emergency.status = "accepted";

        await emergency.save();

        const requid = emergency.userId
        const requestedUser = await User.findById(requid).select('-password');

        const helperUser = await User.findById(helper).select('-password');

        const mailtext = `Your emergency request has been accepted by ${helperUser.userName}. 

                            Helper : ${helperUser.firstName + helperUser.lastName}
                            Email : ${helperUser.email}
                            Contact Number : ${helperUser.mobile}
                            Address : ${helperUser.address}

                            Help is on the way!`

        sendEmail(requestedUser.email, 'Emergency Request Accepted', mailtext);

        return res.status(200).json({
            message: "Emergency accepted successfully.",
            emergency: {
                userId: emergency.userId,
                message: emergency.message,
                category: emergency.category,
                status: emergency.status,
                helper: emergency.helper,
            },
        });

    } catch (error) {
        console.error(error);
        return res.status(error.status || 500).json({ message: error.message || "Internal server error" });
    }
};


exports.CompleteRequest = async (req, res) => {
    try {
        const { user } = req.body;
        const { emergencyId } = req.params;
        
        if (!emergencyId) {
            return res.status(400).json({ message: "Emergency id is required." });
        }

        if (!user) {
            return res.status(400).json({ message: "User not found." });
        }

        if (!user.user._id) {
            return res.status(400).json({ message: "User ID is not found." });
        }

        const emergency = await Emergency.findById(emergencyId);

        if (!emergency) {
            return res
                .status(400)
                .json({ message: "Emergency request not found. Inavalid ID." });
        }

        emergency.status = "completed";

        await emergency.save();

        return res.status(200).json({
            message: "Emergency completed successfully.",
            emergency: {
                userId: emergency.userId,
                message: emergency.message,
                category: emergency.category,
                status: emergency.status,
                helper: emergency.helperId,
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(error.status).json({ message: error.message });
    }
};

exports.UpdateStatus = async (req, res) => {
    try {
        const { newStatus } = req.body;
        const { emergencyId } = req.params;

        if (!emergencyId) {
            return res.status(400).json({ message: "Emergency id is required." });
        }

        if (!newStatus) {
            return res.status(400).json({ message: "New status is required." });
        }

        const emergency = await Emergency.findById(emergencyId);

        if (!emergency) {
            return res
                .status(400)
                .json({ message: "Emergency request not found. Inavalid ID." });
        }

        emergency.status = newStatus;

        await emergency.save();

        return res.status(200).json({
            message: "Emergency updated successfully.",
            emergency: {
                userId: emergency.userId,
                message: emergency.message,
                category: emergency.category,
                status: emergency.status,
                helper: emergency.helperId,
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(error.status).json({ message: error.message });
    }
};

exports.AllPendingEmergency = async (req, res) => {
    try {
        const {user} = req.body;

        if (!user) {
            return res.status(400).json({ message: "User not found." });
        }

        if (!user.user._id) {
            return res.status(400).json({ message: "User ID is not found." });
        }

        const userId = user.user._id;

        const emergencylist = await Emergency.find({ status: 'pending'})
        // const emergencylist = await Emergency.find({ status: 'pending', userId: { $ne: userId } })

        return res.status(200).json({
            message: "Emergency retrieved successfully.",
            emergencylist: emergencylist,
        });
    } catch (error) {
        console.error(error);
        return res.status(error.status).json({ message: error.message });
    }
};

exports.UserRequestedAllEmergency = async (req, res) => {
    try {
        const {user} = req.body;

        if (!user) {
            return res.status(400).json({ message: "User not found." });
        }

        if (!user.user._id) {
            return res.status(400).json({ message: "User ID is not found." });
        }

        const userId = user.user._id;

        const emergencylist = await Emergency.find({ userId: userId })

        return res.status(200).json({
            message: "Emergency retrieved successfully.",
            emergencylist: emergencylist,
        });
    } catch (error) {
        console.error(error);
        return res.status(error.status).json({ message: error.message });
    }
};

exports.UserAcceptedAllEmergency = async (req, res) => {
    try {
        const {user} = req.body;

        if (!user) {
            return res.status(400).json({ message: "User not found." });
        }

        if (!user.user._id) {
            return res.status(400).json({ message: "User ID is not found." });
        }

        const userId = user.user._id;

        const emergencylist = await Emergency.find({ helper: userId, status: 'accepted' });

        return res.status(200).json({
            message: "Emergency retrieved successfully.",
            emergencylist: emergencylist,
        });
    } catch (error) {
        console.error(error);
        return res.status(error.status).json({ message: error.message });
    }
};

exports.UserCompletedAllEmergency = async (req, res) => {
    try {
        const {user} = req.body;

        if (!user) {
            return res.status(400).json({ message: "User not found." });
        }

        if (!user.user._id) {
            return res.status(400).json({ message: "User ID is not found." });
        }

        const userId = user.user._id;

        const emergencylist = await Emergency.find({ helper: userId, status: 'completed' });
          
        return res.status(200).json({
            message: "Emergency retrieved successfully.",
            emergencylist: emergencylist,
        });
    } catch (error) {
        console.error(error);
        return res.status(error.status).json({ message: error.message });
    }
};

exports.EmergencyDetails = async (req, res) => {
    try {
        const { user } = req.body;
        const { emergencyId } = req.params;

        if (!user) {
            return res.status(400).json({ message: "User not found." });
        }

        if (!user.user._id) {
            return res.status(400).json({ message: "User ID is not found." });
        }

        const emergency = await Emergency.findById(emergencyId);
        const requid = emergency.userId
        const requestedUser = await User.findById(requid).select('-password');
        const helpuid = emergency.helper
        const helperUser = await User.findById(helpuid).select('-password');

        const emergencyData = {
            id : emergency._id,
            user: emergency.userId,
            message: emergency.message,
            category: emergency.category,
            location: emergency.location,
            helper: emergency.helper,
            status: emergency.status,
            userdata: requestedUser,
            helperdata: helperUser,
            firstname: requestedUser.firstName,
            lastName: requestedUser.lastName,
            email: requestedUser.email,
            mobile: requestedUser.mobile,
            address: requestedUser.address,
            nic: requestedUser.nic
        }

        return res.status(200).json({
            message: "Emergency data retrieved successfully.",
            emergencydata: emergencyData,
        });

    } catch (error) {
        console.error(error);
        return res.status(error.status).json({ message: error.message });
    }
}