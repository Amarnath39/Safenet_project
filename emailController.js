const { sendConfirmationEmail, testEmailConfiguration } = require('./emailService');

/**
 * Email Controller for SafeNet Case Confirmations
 * Handles API endpoints for email functionality
 */

/**
 * API endpoint to send case confirmation email
 * POST /api/send-confirmation
 * 
 * Expected request body:
 * {
 *   "name": "John Doe",
 *   "email": "john@example.com", 
 *   "caseDetails": "Description of the case..."
 * }
 */
const sendCaseConfirmation = async (req, res) => {
    try {
        const { name, email, caseDetails } = req.body;

        // Validate required fields
        if (!name || !email || !caseDetails) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields',
                message: 'Please provide name, email, and caseDetails'
            });
        }

        // Trim whitespace from inputs
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedCaseDetails = caseDetails.trim();

        // Additional validation
        if (trimmedName.length < 2) {
            return res.status(400).json({
                success: false,
                error: 'Invalid name',
                message: 'Name must be at least 2 characters long'
            });
        }

        if (trimmedCaseDetails.length < 10) {
            return res.status(400).json({
                success: false,
                error: 'Invalid case details',
                message: 'Case details must be at least 10 characters long'
            });
        }

        console.log(`📨 Processing email confirmation request for: ${trimmedEmail}`);

        // Send confirmation email
        const emailResult = await sendConfirmationEmail(trimmedName, trimmedEmail, trimmedCaseDetails);

        if (emailResult.success) {
            // Success response
            return res.status(200).json({
                success: true,
                message: 'Case confirmation email sent successfully',
                data: {
                    caseId: emailResult.caseId,
                    recipient: emailResult.recipient,
                    messageId: emailResult.messageId
                }
            });
        } else {
            // Email sending failed
            console.error('Email sending failed:', emailResult.error);
            return res.status(500).json({
                success: false,
                error: 'Failed to send confirmation email',
                message: emailResult.error,
                details: emailResult.details
            });
        }

    } catch (error) {
        console.error('❌ Error in sendCaseConfirmation:', error);
        return res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'An unexpected error occurred while processing your request'
        });
    }
};

/**
 * API endpoint to test email configuration
 * GET /api/test-email-config
 */
const testEmailConfig = async (req, res) => {
    try {
        console.log('🧪 Testing email configuration...');
        const isConfigValid = await testEmailConfiguration();
        
        if (isConfigValid) {
            return res.status(200).json({
                success: true,
                message: 'Email configuration is valid and ready to use'
            });
        } else {
            return res.status(500).json({
                success: false,
                error: 'Email configuration test failed',
                message: 'Please check your Gmail credentials in the .env file'
            });
        }
    } catch (error) {
        console.error('❌ Error testing email configuration:', error);
        return res.status(500).json({
            success: false,
            error: 'Configuration test error',
            message: error.message
        });
    }
};

/**
 * API endpoint to send a test email
 * POST /api/send-test-email
 * 
 * Expected request body:
 * {
 *   "testEmail": "test@example.com"
 * }
 */
const sendTestEmail = async (req, res) => {
    try {
        const { testEmail } = req.body;

        if (!testEmail) {
            return res.status(400).json({
                success: false,
                error: 'Missing test email address'
            });
        }

        console.log(`🧪 Sending test email to: ${testEmail}`);

        // Send test email with sample data
        const emailResult = await sendConfirmationEmail(
            'Test User',
            testEmail,
            'This is a test case submission to verify the email functionality is working correctly.'
        );

        if (emailResult.success) {
            return res.status(200).json({
                success: true,
                message: 'Test email sent successfully',
                data: {
                    caseId: emailResult.caseId,
                    recipient: emailResult.recipient,
                    messageId: emailResult.messageId
                }
            });
        } else {
            return res.status(500).json({
                success: false,
                error: 'Failed to send test email',
                message: emailResult.error,
                details: emailResult.details
            });
        }

    } catch (error) {
        console.error('❌ Error sending test email:', error);
        return res.status(500).json({
            success: false,
            error: 'Test email error',
            message: error.message
        });
    }
};

module.exports = {
    sendCaseConfirmation,
    testEmailConfig,
    sendTestEmail
};
