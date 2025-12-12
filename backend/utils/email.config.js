import dotenv from "dotenv";
dotenv.config();

import axios from "axios";
import { PASSWORD_RESET_REQUEST_TEMPLATE } from "../utils/emailTemplate.js";
export const sendEmail = async (to, subject, link) => {
  try {
    const response = await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender: {
          name: process.env.SENDER_NAME,
          email: process.env.SENDER_EMAIL,
        },
        to: [{ email: to }],
        subject,
        htmlContent: PASSWORD_RESET_REQUEST_TEMPLATE.replace(
          "{resetURL}",
          link
        ),
      },
      {
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Email sent:", response.data);
    return true;
  } catch (error) {
    console.error("Email error:", error.response?.data || error.message);
    return false;
  }
};
