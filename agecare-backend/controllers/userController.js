const User = require("../models/user");

exports.UserProfile = async (req, res) => {
  try {
    const { user } = req.body;

    if (!user) {
      return res.status(400).json({ message: "User not found." });
    }

    if (!user.user._id) {
      return res.status(400).json({ message: "User ID is not found." });
    }

    const userId = user.user._id;

    const userProfile = await User.findById(userId)

    return res
      .status(200)
      .json({
        message: "User profile retreived in successfully",
        user: {
          _id: userProfile._id,
          firstName: userProfile.firstName,
          lastName: userProfile.lastName,
          userName: userProfile.userName,
          email: userProfile.email,
          mobile: userProfile.mobile,
          gender: userProfile.gender,
          address: userProfile.address,
          nic: userProfile.nic,
        },
      });
  } catch (error) {
    console.error(error);
    return res.status(error.status).json({ message: error.message });
  }
};

exports.HelperProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const userProfile = await User.findById(id)

    if (!userProfile) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res
      .status(200)
      .json({
        message: "User profile retreived in successfully",
        user: {
          _id: userProfile._id,
          firstName: userProfile.firstName,
          lastName: userProfile.lastName,
          userName: userProfile.userName,
          email: userProfile.email,
          mobile: userProfile.mobile,
          gender: userProfile.gender,
          address: userProfile.address,
          nic: userProfile.nic,
        },
      });
  } catch (error) {
    console.error('Error fetching user details:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};
