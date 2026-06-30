const nodemailer = require('nodemailer');

class NotificationService {
  constructor() {
    this.transporter = nodemailer.createTransporter({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });
  }

  // Send priority alert to authorities
  async sendPriorityAlert(issue, authority) {
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: authority.email,
        subject: `🚨 Priority Alert: ${issue.category} - ${issue.priority.level}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
            <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h2 style="color: #dc2626;">Priority Alert: ${issue.priority.level}</h2>
              <h3>${issue.title}</h3>
              <p><strong>Category:</strong> ${issue.category}</p>
              <p><strong>Location:</strong> ${issue.location.address}</p>
              <p><strong>Priority Score:</strong> ${issue.priority.score}/10</p>
              <p><strong>Description:</strong> ${issue.description}</p>
              <p><strong>Reported By:</strong> ${issue.reportedBy.name}</p>
              <p><strong>Contact:</strong> ${issue.reportedBy.phone}</p>
              <a href="${process.env.FRONTEND_URL}/issues/${issue._id}" 
                 style="display: inline-block; margin-top: 20px; padding: 12px 24px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px;">
                View Issue Details
              </a>
            </div>
          </div>
        `
      };

      await this.transporter.sendMail(mailOptions);
      console.log('✅ Priority alert sent to:', authority.email);
    } catch (error) {
      console.error('Error sending priority alert:', error);
    }
  }

  // Send status update to citizen
  async sendStatusUpdate(issue, user) {
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: `Issue Update: ${issue.title}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
            <div style="background-color: white; padding: 30px; border-radius: 10px;">
              <h2 style="color: #2563eb;">Your Issue Has Been Updated</h2>
              <p><strong>Issue:</strong> ${issue.title}</p>
              <p><strong>New Status:</strong> <span style="color: #16a34a; font-weight: bold;">${issue.status}</span></p>
              <p><strong>Latest Update:</strong> ${issue.updates[issue.updates.length - 1]?.message}</p>
              <a href="${process.env.FRONTEND_URL}/issues/${issue._id}" 
                 style="display: inline-block; margin-top: 20px; padding: 12px 24px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px;">
                Track Your Issue
              </a>
            </div>
          </div>
        `
      };

      await this.transporter.sendMail(mailOptions);
      console.log('✅ Status update sent to:', user.email);
    } catch (error) {
      console.error('Error sending status update:', error);
    }
  }

  // Send welcome email
  async sendWelcomeEmail(user) {
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: 'Welcome to Civic Sense! 🎉',
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
            <div style="background-color: white; padding: 30px; border-radius: 10px;">
              <h1 style="color: #2563eb;">Welcome to Civic Sense!</h1>
              <p>Hi ${user.name},</p>
              <p>Thank you for joining our community-driven platform for civic improvement.</p>
              <h3>What you can do:</h3>
              <ul>
                <li>Report civic issues in your area</li>
                <li>Track issue resolution in real-time</li>
                <li>View issues on an interactive map</li>
                <li>Upvote important issues</li>
                <li>Contribute to making your city better</li>
              </ul>
              <a href="${process.env.FRONTEND_URL}" 
                 style="display: inline-block; margin-top: 20px; padding: 12px 24px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px;">
                Get Started
              </a>
            </div>
          </div>
        `
      };

      await this.transporter.sendMail(mailOptions);
      console.log('✅ Welcome email sent to:', user.email);
    } catch (error) {
      console.error('Error sending welcome email:', error);
    }
  }
}

module.exports = new NotificationService();
