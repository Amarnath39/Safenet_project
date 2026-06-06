# SafeNet Email Confirmation Setup Guide

This guide explains how to set up and use the NodeMailer email confirmation system for SafeNet case submissions.

## 📋 Overview

The email system sends professional confirmation emails to users after they submit a case, including:
- Personalized greeting with user's name
- Unique case ID for tracking
- Case details submitted by the user
- Professional HTML template with SafeNet branding
- Privacy and next steps information

## 🔧 Setup Instructions

### 1. Install Required Dependencies

The following packages are already included in your project:
```bash
npm install nodemailer uuid
```

### 2. Configure Gmail App Password

**Important:** You need a 16-character Gmail App Password (not your regular password).

#### Steps to get Gmail App Password:
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Navigate to **Security** → **2-Step Verification** (enable if not already)
3. Go to **Security** → **App passwords**
4. Select **Mail** and **Other (Custom name)**
5. Enter "SafeNet Backend" as the name
6. Copy the 16-character password generated

### 3. Update Environment Variables

Add these lines to your `.env` file:
```env
GMAIL_USER=your_gmail_address@gmail.com
GMAIL_APP_PASSWORD=your_16_character_app_password
```

### 4. Test Email Configuration

Start your server and test the email setup:
```bash
# Test if email configuration is working
GET http://localhost:4001/api/test-email-config

# Send a test email
POST http://localhost:4001/api/send-test-email
Content-Type: application/json

{
  "testEmail": "your_test_email@example.com"
}
```

## 🚀 API Endpoints

### Send Confirmation Email
```http
POST /api/send-confirmation
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "caseDetails": "Description of the case submission..."
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Case confirmation email sent successfully",
  "data": {
    "caseId": "CASE-A1B2C3D4",
    "recipient": "john@example.com",
    "messageId": "<message-id@gmail.com>"
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "Failed to send confirmation email",
  "message": "Invalid email format",
  "details": {
    "code": "INVALID_EMAIL",
    "command": null,
    "response": null
  }
}
```

### Test Email Configuration
```http
GET /api/test-email-config
```

### Send Test Email
```http
POST /api/send-test-email
Content-Type: application/json

{
  "testEmail": "test@example.com"
}
```

## 💻 Frontend Integration

### Basic Usage
```javascript
const sendConfirmation = async (formData) => {
  try {
    const response = await fetch('http://localhost:4001/api/send-confirmation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        caseDetails: formData.details
      })
    });

    const result = await response.json();
    
    if (result.success) {
      console.log('Email sent! Case ID:', result.data.caseId);
      return result.data.caseId;
    } else {
      console.error('Email failed:', result.error);
      return null;
    }
  } catch (error) {
    console.error('Network error:', error);
    return null;
  }
};
```

### Integration with Existing Form
```javascript
// After successful case submission to database
const handleCaseSubmission = async (formData) => {
  // 1. Save to database (existing endpoint)
  const saveResult = await submitToDatabase(formData);
  
  if (saveResult.success) {
    // 2. Send confirmation email
    const emailResult = await sendConfirmation({
      name: formData.name,
      email: formData.email,
      caseDetails: formData.details
    });
    
    return {
      success: true,
      caseId: saveResult.caseId,
      emailSent: emailResult !== null
    };
  }
};
```

## 📧 Email Template Features

The confirmation email includes:
- **Professional SafeNet branding**
- **Highlighted case ID** for easy reference
- **Case details** in a formatted box
- **Next steps** information
- **Privacy notice** for user confidence
- **Responsive HTML design**
- **Plain text fallback** for compatibility

## 🔍 Troubleshooting

### Common Issues:

1. **"Authentication failed"**
   - Ensure 2-Factor Authentication is enabled on Gmail
   - Use App Password, not regular Gmail password
   - Check GMAIL_USER and GMAIL_APP_PASSWORD in .env

2. **"Invalid email format"**
   - Email validation requires proper format (user@domain.com)
   - Check for extra spaces or invalid characters

3. **"Missing required fields"**
   - Ensure name, email, and caseDetails are provided
   - Name must be at least 2 characters
   - Case details must be at least 10 characters

4. **"Network error"**
   - Check if backend server is running on port 4001
   - Verify CORS is properly configured
   - Check firewall/antivirus blocking connections

### Testing Steps:
1. Test email configuration: `GET /api/test-email-config`
2. Send test email to yourself: `POST /api/send-test-email`
3. Check Gmail sent folder for test emails
4. Verify email arrives in recipient inbox

## 🔒 Security Features

- **Input validation** for all fields
- **Email format validation** using regex
- **Error handling** with detailed logging
- **Environment variable protection** for credentials
- **TLS encryption** for email transmission
- **No sensitive data** in error responses

## 📁 File Structure

```
yodhav-backend/
├── emailService.js          # Core email functionality
├── emailController.js       # API endpoint handlers
├── app.js                   # Updated with email routes
├── .env.example            # Environment configuration template
├── frontend-integration-example.js  # Frontend integration examples
└── README-Email-Setup.md   # This setup guide
```

## 🎯 Next Steps

1. Configure your Gmail App Password
2. Update your .env file with credentials
3. Test the email configuration
4. Integrate with your frontend form
5. Test end-to-end functionality

For additional support or questions, refer to the `frontend-integration-example.js` file for detailed code examples.
