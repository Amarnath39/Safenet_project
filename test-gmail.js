require('dotenv').config();
const { testEmailConfiguration, sendConfirmationEmail } = require('./emailService');

console.log('🧪 Testing Gmail Configuration...\n');

// Check environment variables
console.log('📋 Environment Variables Check:');
console.log('GMAIL_USER:', process.env.GMAIL_USER || '❌ Missing');
console.log('GMAIL_APP_PASSWORD:', process.env.GMAIL_APP_PASSWORD ? '✅ Set (16 chars)' : '❌ Missing');

if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.error('\n❌ Gmail credentials are missing from .env file');
    console.error('Please uncomment and set:');
    console.error('GMAIL_USER=your-email@gmail.com');
    console.error('GMAIL_APP_PASSWORD=your-16-char-app-password');
    process.exit(1);
}

// Test email configuration
async function testGmailSetup() {
    console.log('\n📤 Testing Gmail connection...');
    
    const isConfigValid = await testEmailConfiguration();
    
    if (isConfigValid) {
        console.log('✅ Gmail configuration is valid!');
        
        // Test sending an actual email
        console.log('\n📧 Testing email send...');
        const testResult = await sendConfirmationEmail(
            'Test User',
            process.env.GMAIL_USER, // Send to yourself for testing
            'This is a test case submission to verify Gmail email functionality.'
        );
        
        if (testResult.success) {
            console.log('✅ Test email sent successfully!');
            console.log('📧 Message ID:', testResult.messageId);
            console.log('🎯 Check your email inbox for the confirmation email');
        } else {
            console.error('❌ Test email failed:', testResult.error);
            console.error('Details:', testResult.details);
        }
    } else {
        console.error('❌ Gmail configuration failed');
        console.error('Please check your credentials and try again');
    }
}

testGmailSetup().catch(console.error);
