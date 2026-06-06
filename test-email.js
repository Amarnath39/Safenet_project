require('dotenv').config();
const sendgrid = require('@sendgrid/mail');

// Test script to verify SendGrid configuration
console.log('🧪 Testing SendGrid Configuration...\n');

// Check environment variables
console.log('📋 Environment Variables Check:');
console.log('SENDGRID_API_KEY:', process.env.SENDGRID_API_KEY ? '✅ Set' : '❌ Missing');
console.log('SENDGRID_FROM_EMAIL:', process.env.SENDGRID_FROM_EMAIL ? '✅ Set' : '❌ Missing');
console.log('SENDGRID_FROM_NAME:', process.env.SENDGRID_FROM_NAME ? '✅ Set' : '❌ Missing');

if (!process.env.SENDGRID_API_KEY) {
    console.error('\n❌ SENDGRID_API_KEY is missing from .env file');
    console.error('Please add your SendGrid API key to continue testing');
    process.exit(1);
}

if (!process.env.SENDGRID_FROM_EMAIL) {
    console.error('\n❌ SENDGRID_FROM_EMAIL is missing from .env file');
    console.error('Please add your verified sender email to continue testing');
    process.exit(1);
}

// Validate API key format
if (!process.env.SENDGRID_API_KEY.startsWith('SG.')) {
    console.error('\n❌ Invalid API key format');
    console.error('SendGrid API keys should start with "SG."');
    console.error('Please check your API key in the .env file');
    process.exit(1);
}

// Configure SendGrid
sendgrid.setApiKey(process.env.SENDGRID_API_KEY);

// Test email configuration
const testEmail = {
    to: 'test@example.com', // Replace with your email for testing
    from: {
        email: process.env.SENDGRID_FROM_EMAIL,
        name: process.env.SENDGRID_FROM_NAME || 'Yodhav Test'
    },
    subject: 'SendGrid Configuration Test',
    html: `
        <div style="max-width: 600px; margin: auto; font-family: Arial, sans-serif; padding: 20px;">
            <h2 style="color: #28a745;">✅ SendGrid Test Email</h2>
            <p>This is a test email to verify your SendGrid configuration is working correctly.</p>
            <p><strong>Configuration Details:</strong></p>
            <ul>
                <li>From Email: ${process.env.SENDGRID_FROM_EMAIL}</li>
                <li>From Name: ${process.env.SENDGRID_FROM_NAME || 'Yodhav Test'}</li>
                <li>Timestamp: ${new Date().toISOString()}</li>
            </ul>
            <p>If you received this email, your SendGrid setup is working correctly! 🎉</p>
        </div>
    `,
    mailSettings: {
        sandboxMode: {
            enable: false
        }
    }
};

console.log('\n📤 Testing email send...');
console.log('To:', testEmail.to);
console.log('From:', testEmail.from.email);
console.log('Subject:', testEmail.subject);

// Uncomment the lines below and replace test@example.com with your email to test
/*
sendgrid.send(testEmail)
    .then((response) => {
        console.log('\n✅ Test email sent successfully!');
        console.log('📊 Status Code:', response[0].statusCode);
        console.log('📋 Response Headers:', JSON.stringify(response[0].headers, null, 2));
        console.log('\n🎯 Check your email inbox (and spam folder) for the test email');
    })
    .catch((error) => {
        console.error('\n❌ Test email failed:');
        if (error.response) {
            console.error('📊 Status Code:', error.response.statusCode);
            console.error('📋 Error Body:', JSON.stringify(error.response.body, null, 2));
        } else {
            console.error('🌐 Error:', error.message);
        }
    });
*/

console.log('\n📝 To test email sending:');
console.log('1. Replace test@example.com with your actual email address');
console.log('2. Uncomment the sendgrid.send() block at the bottom of this file');
console.log('3. Run: node test-email.js');
