import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const sendNotification = async (data) => {
  try {
    const adminEmail = process.env.EMAIL_USER;

    // Destructure all fields
    const { email, name, address, phone, birthday } = data;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: adminEmail,
      subject: 'New Corazon Events Subscriber! 🚀',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
          <h2 style="color: #DC143C;">New Subscriber Alert!</h2>
          <p>You have a new fan joining the list:</p>
          <div style="background-color: white; padding: 15px; border-radius: 5px; border-left: 5px solid #DC143C;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
            <p><strong>Address:</strong> ${address || 'N/A'}</p>
            <p><strong>Birthday:</strong> ${birthday || 'N/A'}</p>
            <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
          </div>
          <p>Let's get this party started!</p>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Notification email sent: ' + info.response);
    return true;
  } catch (error) {
    console.error('Error sending email notification:', error);
    return false;
  }
};
