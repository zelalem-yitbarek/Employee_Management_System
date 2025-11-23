import User from "../server/Models/Users.js";
import bcrypt from "bcrypt";
import connectToDatabase from "./db/db.js";

const userRegister = async () => {
  try {
    await connectToDatabase();
    // Check if admin already exists
    const existing = await User.findOne({ phone: "911652133" });
    if (existing) {
      console.log("Admin already exists");
      return;
    }

    const hashPassword = await bcrypt.hash("admin", 10);

    const newUser = new User({
      fullname: "Admin",
      phone: "911652133",
      password: hashPassword,
      role: "admin",
    });

    await newUser.save();

    console.log("Admin user created successfully!");
  } catch (error) {
    console.log("Error creating admin user:", error);
  }
};

userRegister();     // <-- REQUIRED
export default userRegister;
