const nodemailer = require('nodemailer');
const { v4: uuidv4 } = require('uuid');

/**
 * Email Service for SafeNet Case Confirmations
 * Uses NodeMailer with Gmail SMTP authentication
 */

// Create Gmail transporter with app password authentication
const createEmailTransporter = () => {
    // Check if required environment variables are set
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
        throw new Error('Gmail credentials not configured. Please set GMAIL_USER and GMAIL_APP_PASSWORD in your .env file');
    }

    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD // 16-character app password
        },
        // Additional security options
        secure: true,
        tls: {
            rejectUnauthorized: false
        }
    });
};

/**
 * Generate a unique case ID
 * @returns {string} Formatted case ID (e.g., CASE-A1B2C3D4)
 */
const generateCaseId = () => {
    return 'CASE-' + uuidv4().substring(0, 8).toUpperCase();
};

/**
 * Create HTML email template for case confirmation
 * @param {string} name - User's name
 * @param {string} caseId - Generated case ID
 * @param {string} caseDetails - Case details submitted by user
 * @returns {string} HTML email content
 */
const createEmailTemplate = (name, caseId, caseDetails) => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Case Submission Confirmation</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background-color: #f8f9fa; border-radius: 10px; padding: 30px; border: 1px solid #dee2e6;">
            <!-- Header -->
            <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #d9534f; margin: 0; font-size: 28px;">SafeNet</h1>
                <p style="color: #6c757d; margin: 5px 0 0 0; font-size: 14px;">Case Submission Confirmation</p>
            </div>

            <!-- Greeting -->
            <h2 style="color: #2c3e50; margin-bottom: 20px;">Hello ${name},</h2>
            
            <!-- Confirmation Message -->
            <p style="font-size: 16px; margin-bottom: 25px;">
                Thank you for submitting your case to SafeNet. We have successfully received your report and it has been assigned a unique case ID for tracking purposes.
            </p>

            <!-- Case ID Highlight -->
            <div style="background-color: #e8f5e8; padding: 20px; border-radius: 8px; margin: 25px 0; text-align: center; border-left: 4px solid #28a745;">
                <h3 style="color: #155724; margin: 0 0 10px 0; font-size: 18px;">Your Case ID</h3>
                <p style="font-size: 24px; font-weight: bold; color: #007bff; margin: 0; letter-spacing: 2px; font-family: 'Courier New', monospace;">${caseId}</p>
                <p style="font-size: 14px; color: #6c757d; margin: 10px 0 0 0;">Please save this ID for future reference</p>
            </div>

            <!-- Case Details -->
            <div style="background-color: #ffffff; padding: 20px; border-radius: 8px; margin: 25px 0; border: 1px solid #dee2e6;">
                <h4 style="color: #495057; margin: 0 0 15px 0; font-size: 16px;">Case Details Submitted:</h4>
                <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; border-left: 3px solid #007bff;">
                    <p style="margin: 0; font-size: 14px; line-height: 1.5;">${caseDetails}</p>
                </div>
            </div>

            <!-- Next Steps -->
            <div style="margin: 25px 0;">
                <h4 style="color: #495057; margin-bottom: 15px;">What happens next?</h4>
                <ul style="color: #6c757d; font-size: 14px; padding-left: 20px;">
                    <li style="margin-bottom: 8px;">Your case will be reviewed by our team within 24-48 hours</li>
                    <li style="margin-bottom: 8px;">You can track your case status using the Case ID provided above</li>
                    <li style="margin-bottom: 8px;">We will contact you if additional information is required</li>
                    <li style="margin-bottom: 8px;">All information is kept strictly confidential</li>
                </ul>
            </div>

            <!-- Privacy Notice -->
            <div style="background-color: #fff3cd; padding: 15px; border-radius: 8px; margin: 25px 0; border: 1px solid #ffeaa7;">
                <p style="margin: 0; font-size: 14px; color: #856404;">
                    <strong>Privacy Notice:</strong> Your information is treated with the utmost confidentiality. Your identity and personal data will never be shared or exposed under any circumstances.
                </p>
            </div>

            <!-- Footer -->
            <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6;">
                <p style="color: #6c757d; font-size: 12px; margin: 0;">
                    This is an automated confirmation from SafeNet. Please do not reply to this email.
                </p>
                <p style="color: #6c757d; font-size: 12px; margin: 5px 0 0 0;">
                    Thank you for helping make our community safer.
                </p>
            </div>
        </div>
    </body>
    </html>
    `;
};

/**
 * Send confirmation email to user
 * @param {string} name - User's name
 * @param {string} email - User's email address
 * @param {string} caseDetails - Case details submitted by user
 * @param {string} caseId - Existing case ID from database
 * @returns {Promise<Object>} Success/error response with case ID
 */
const sendConfirmationEmail = async (name, email, caseDetails, caseId) => {
    try {
        // Input validation
        if (!name || !email || !caseDetails || !caseId) {
            throw new Error('Missing required fields: name, email, caseDetails, and caseId are required');
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            throw new Error('Invalid email format');
        }

        // Use the provided case ID instead of generating a new one

        // Create transporter
        const transporter = createEmailTransporter();

        // Verify transporter configuration
        await transporter.verify();
        console.log('✅ Email transporter verified successfully');

        // Create email content
        const htmlContent = createEmailTemplate(name, caseId, caseDetails);

        // Email options
        const mailOptions = {
            from: {
                name: 'SafeNet Support',
                address: process.env.GMAIL_USER
            },
            to: email,
            subject: 'Case Submission Confirmation - SafeNet',
            html: htmlContent,
            // Plain text fallback
            text: `Hello ${name},

Your case with ID ${caseId} has been received. 

Case Details: ${caseDetails}

Thank you for submitting your case to SafeNet. We will review it and get back to you soon.

This is an automated confirmation. Please do not reply to this email.`
        };

        // Send email
        console.log(`📤 Sending confirmation email to: ${email}`);
        const info = await transporter.sendMail(mailOptions);
        
        console.log('✅ Email sent successfully!');
        console.log(`📧 Message ID: ${info.messageId}`);
        console.log(`🎯 Email delivered to: ${email}`);

        return {
            success: true,
            message: 'Confirmation email sent successfully',
            caseId: caseId,
            messageId: info.messageId,
            recipient: email
        };

    } catch (error) {
        console.error('❌ Email sending failed:', error.message);
        
        // Return detailed error information
        return {
            success: false,
            error: error.message,
            details: {
                code: error.code || 'UNKNOWN_ERROR',
                command: error.command || null,
                response: error.response || null
            }
        };
    }
};

/**
 * Test email configuration
 * @returns {Promise<boolean>} True if configuration is valid
 */
const testEmailConfiguration = async () => {
    try {
        const transporter = createEmailTransporter();
        await transporter.verify();
        console.log('✅ Email configuration test passed');
        return true;
    } catch (error) {
        console.error('❌ Email configuration test failed:', error.message);
        return false;
    }
};

module.exports = {
    sendConfirmationEmail,
    testEmailConfiguration,
    generateCaseId
};
