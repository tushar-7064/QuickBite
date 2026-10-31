const nodemailer = require("nodemailer");

const createTransporter = () => {
  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_MAIL;
  const pass = (process.env.SMTP_PASSWORD || "").replace(/\s+/g, "");

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });
};

const sendResetOtpEmail = async (toEmail, otp, userName = "Valued Customer") => {
  const transporter = createTransporter();

  const mailOptions = {
    from: `"QuickBite Food Delivery" <${process.env.SMTP_MAIL}>`,
    to: toEmail,
    subject: `🔐 ${otp} is your QuickBite Password Reset Code`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; color: #1e293b; }
          .container { max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
          .header { background: linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%); padding: 32px 24px; text-align: center; color: white; }
          .header h1 { margin: 0; font-size: 26px; font-weight: 800; letter-spacing: -0.5px; }
          .header p { margin: 6px 0 0; opacity: 0.95; font-size: 14px; }
          .content { padding: 32px 28px; }
          .greeting { font-size: 16px; font-weight: 600; color: #1e293b; margin-bottom: 12px; }
          .desc { font-size: 14px; color: #64748b; line-height: 1.6; margin-bottom: 24px; }
          .otp-box { background: #fff5f0; border: 2px dashed #ff6b35; border-radius: 12px; padding: 20px; text-align: center; margin: 24px 0; }
          .otp-code { font-size: 34px; font-weight: 800; letter-spacing: 8px; color: #ff6b35; margin: 0; font-family: monospace; }
          .otp-timer { font-size: 13px; color: #e0531c; margin-top: 8px; font-weight: 600; }
          .warning { background: #f8fafc; border-left: 4px solid #94a3b8; padding: 12px 16px; font-size: 13px; color: #64748b; margin-top: 24px; border-radius: 4px; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #94a3b8; border-top: 1px solid #f1f5f9; background: #fafafa; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🍔 QuickBite</h1>
            <p>Password Reset Verification</p>
          </div>
          <div class="content">
            <div class="greeting">Hello ${userName},</div>
            <p class="desc">We received a request to reset the password for your QuickBite account. Please use the verification code below to set a new password:</p>
            
            <div class="otp-box">
              <div class="otp-code">${otp}</div>
              <div class="otp-timer">⏱ Valid for 10 minutes</div>
            </div>

            <p class="desc" style="font-size: 13px; margin-bottom: 0;">Enter this 6-digit code on the reset password screen to complete the verification.</p>

            <div class="warning">
              <strong>Security Note:</strong> Never share this OTP with anyone. If you didn't request a password reset, you can safely ignore this email.
            </div>
          </div>
          <div class="footer">
            © ${new Date().getFullYear()} QuickBite Food Delivery. All rights reserved.
          </div>
        </div>
      </body>
      </html>
    `,
  };

  return await transporter.sendMail(mailOptions);
};

module.exports = {
  createTransporter,
  sendResetOtpEmail,
};
