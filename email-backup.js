// Backup email solution using Nodemailer with Gmail SMTP
const nodemailer = require('nodemailer');

// Gmail SMTP configuration
const createGmailTransporter = () => {
    return nodemailer.createTransporter({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER, // Your Gmail address
            pass: process.env.GMAIL_APP_PASSWORD // Gmail App Password (not regular password)
        }
    });
};

// Alternative email sending function
const sendEmailWithGmail = async (to, name, details, location, imagePath) => {
    try {
        const transporter = createGmailTransporter();
        
        const emailContent = `
            <div style="max-width: 600px; margin: auto; font-family: Arial, sans-serif; background-color: #f9f9f9; border: 1px solid #ddd; border-radius: 10px; padding: 20px;">
                <h2 style="text-align: center; color: #d9534f;">Yodhav - Drug Abuse Report Received</h2>
                <p>Dear <strong>${name}</strong>,</p>
                <p>We have successfully received your report regarding drug-related activity.</p>

                <p><strong>Your Details:</strong></p>
                <ul>
                    <li><strong>Email:</strong> ${to}</li>
                    <li><strong>Pincode:</strong> ${location}</li>
                    <li><strong>Report:</strong> ${details}</li>
                    ${imagePath ? '<li><strong>Image:</strong> Attached</li>' : ''}
                </ul>

                <p>We want to assure you that your information is treated with the utmost confidentiality.</p>
                <p><strong>Your privacy is protected and respected at every step</strong>.</p>
                <p>Thank you for standing up and supporting a drug-free society. Your courage makes a difference.</p>

                <hr>
                <p style="font-size: 12px; color: #888;">This is an automated confirmation from Yodhav, Kerala Police Anti-Drug Initiative.</p>
            </div>
        `;

        const mailOptions = {
            from: `"Yodhav - Kerala Police" <${process.env.GMAIL_USER}>`,
            to: to,
            subject: `Yodhav Report Confirmation - Thank You, ${name}`,
            html: emailContent
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('✅ Gmail email sent successfully!');
        console.log('📧 Message ID:', info.messageId);
        return { success: true, messageId: info.messageId };
        
    } catch (error) {
        console.error('❌ Gmail email failed:', error.message);
        return { success: false, error: error.message };
    }
};

module.exports = { sendEmailWithGmail };
