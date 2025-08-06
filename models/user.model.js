import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
	{
		email: {
			type: String,
			required: true,
			unique: true,
		},
		password: {
			type: String,
			required: true,
		},
		name: {
			type: String,
			required: true,
		},
		lastLogin: {
			type: Date,
			default: Date.now,
		},
		isVerified: {
			type: Boolean,
			default: false,
		},
		resetPasswordToken: String, // token to reset password
		resetPasswordExpiresAt: Date, // date to reset password
		verificationToken: String, // token to verify email
		verificationTokenExpiresAt: Date, // date to verify email
	},
	{ timestamps: true }
);

export const User = mongoose.model("User", userSchema);
