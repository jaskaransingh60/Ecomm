const verifyEmailTemplate = ({name, url}) => {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2 style="color: #4CAF50;">Hello ${name},</h2>
        <p>Thank you for registering with us! Please verify your email address by clicking the link below:</p>
        <a href="${url}" style="display: inline-block; padding: 10px 20px; margin: 20px 0; font-size: 16px; color: #fff; background-color: #4CAF50; text-decoration: none; border-radius: 5px;">Verify Email</a>
        <p>If you did not sign up for this account, please ignore this email.</p>
        <p>Best regards,<br/>The Blinket Team</p>
    </div>
  
    `;
};

export default verifyEmailTemplate;