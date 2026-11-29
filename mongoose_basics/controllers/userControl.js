import { User } from "../models/user.js";

export const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    // const user = new User(req.body);
    // user.role = "admin"
    // await user.save()

    res.status(200).json({
      success: true,
      message: "Account Create Successfully",
      user,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: "Account Creation Failed",
      error: error.message,
    });
  }
};

export const multiUserCreate = async (req, res) => {
  const user = await User.insertMany(req.body);
  try {
    res.status(200).json({
      success: true,
      message: "Account Create Successfully",
      user,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: "Account Creation Failed",
      error: error.message,
    });
  }
};

export const getAllUser = async (req, res) => {
  const users = await User.find();
  try {
    if (!users) {
      res.status(400).json({
        success: false,
        message: "User Not Found!",
      });
    }
    res.status(200).json({
      success: true,
      message: "User Data Fetching Successfully!",
      users,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: "User Fetch Failed",
      error: message.error,
    });
  }
};

export const getEmail = async (req, res)=>{
    const {email} = req.params;
    const userEmail = await User.findOne({email}).select('-password');
    try {
        res.status(200).json({
            success: true,
            message: "Email Find Successfully!",
            userEmail
        })
    } catch (error) {
        res.status(404).json({
            success: false,
            message: "Email Not Found",
            error: error.message
        })
    }
}
