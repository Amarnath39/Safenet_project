
require('dotenv').config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const sendgrid = require("@sendgrid/mail");
const nodemailer = require("nodemailer");
const multer = require("multer");
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');

// Models
const Admin = require('./models/admin');

const yodhavmodal = require("./models/yodhav");
const app = express();

// Import email functions directly
const { sendConfirmationEmail, testEmailConfiguration } = require("./emailService");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (for uploaded images)
app.use('/uploads', express.static('uploads'));

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve the form page (alternative route)
app.get('/yodh', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/') // Make sure this directory exists
    },
    filename: function (req, file, cb) {
        // Generate unique filename with timestamp
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

// Admin Logout (for JWT-less flow, this simply responds success; client should clear stored auth state)
app.post('/api/admin/logout', (req, res) => {
    return res.json({ success: true, message: 'Logout successful' });
});

const upload = multer({ 
    storage: storage,
    fileFilter: function (req, file, cb) {
        // Accept only image files
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'), false);
        }
    },
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    }
});

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || "mongodb+srv://newuser:newuser123@cluster0.tltdtp9.mongodb.net/yodhavDb?retryWrites=true&w=majority&appName=Cluster0");

// SendGrid configuration (optional)
if (process.env.SENDGRID_API_KEY && process.env.SENDGRID_FROM_EMAIL) {
    sendgrid.setApiKey(process.env.SENDGRID_API_KEY);
    console.log('✅ SendGrid configured successfully');
    console.log('📧 From email:', process.env.SENDGRID_FROM_EMAIL);
} else {
    console.log('⚠️  SendGrid not configured - using NodeMailer for emails');
}

// Gmail SMTP configuration as fallback
const createGmailTransporter = () => {
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
        console.log('⚠️  Gmail fallback not configured - add GMAIL_USER and GMAIL_APP_PASSWORD to .env');
        return null;
    }
    
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD
        }
    });
};

// Function to send email via Gmail SMTP
const sendEmailWithGmail = async (to, name, details, location, imagePath) => {
    const transporter = createGmailTransporter();
    if (!transporter) return { success: false, error: 'Gmail not configured' };
    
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

            <p>We want to assure you that your information is treated with the utmost confidentiality. Your identity and personal data will never be shared or exposed under any circumstances.</p>
            <p><strong>Your privacy is protected and respected at every step</strong>. There will be no breach of data, and your report will be forwarded to the concerned authorities for secure action.</p>
            <p>Thank you for standing up and supporting a drug-free society. Your courage makes a difference.</p>

            <hr>
            <p style="font-size: 12px; color: #888;">This is an automated confirmation from Yodhav, Kerala Police Anti-Drug Initiative. No reply is needed.</p>
        </div>
    `;

    try {
        const mailOptions = {
            from: `"Yodhav - Kerala Police" <${process.env.GMAIL_USER}>`,
            to: to,
            subject: `Yodhav Report Confirmation - Thank You, ${name}`,
            html: emailContent
        };

        const info = await transporter.sendMail(mailOptions);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        return { success: false, error: error.message };
    }
};


// Email validation helper function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add email validation to the form submission
app.post("/yodh", upload.single('image'), (req, res) => {
    const { name, email, details, location, govIdType, govIdNumber } = req.body;
    const imagePath = req.file ? req.file.filename : null;

    console.log("Received form data:", { name, email, details, location, govIdType, govIdNumber, imagePath });

    // Validate email format
    if (!isValidEmail(email)) {
        console.error('❌ Invalid email format:', email);
        return res.status(400).json({ 
            success: false, 
            error: "Invalid email format. Please provide a valid email address." 
        });
    }

    // Require government ID fields
    if (!govIdType || !govIdNumber) {
        console.error('❌ Missing government ID info:', { govIdType, govIdNumber });
        return res.status(400).json({
            success: false,
            error: "Government ID Type and ID Number are required for submission."
        });
    }

    // Generate unique case ID
    const caseId = 'CASE-' + uuidv4().substring(0, 8).toUpperCase();

    const data_store = new yodhavmodal({ 
        caseId,
        name, 
        email, 
        details, 
        location,
        image: imagePath,
        govIdType: govIdType || null,
        govIdNumber: govIdNumber || null,
        status: 'Pending'
    });

    // Save to MongoDB and send email
    data_store.save()
        .then(() => {
            console.log("✅ Data saved to MongoDB successfully");
            
            // Send response immediately without waiting for email
            res.json({ 
                success: true, 
                caseId,
                name, 
                email, 
                details, 
                location,
                image: imagePath,
                govIdType: govIdType || null,
                govIdNumber: govIdNumber || null,
                status: 'Pending'
            });

            // Send email in background using the Gmail service
            console.log('📤 Attempting to send email to:', email);
            console.log('📧 Using Gmail service');

            // Use Gmail email service directly (async operation in background)
            sendConfirmationEmail(name.trim(), email.trim(), details.trim(), caseId)
                .then((emailResult) => {
                    if (emailResult.success) {
                        console.log('✅ Gmail email sent successfully!');
                        console.log('📧 Message ID:', emailResult.messageId);
                        console.log('🎯 Email delivered to:', email);
                        console.log('🆔 Case ID:', emailResult.caseId);
                    } else {
                        console.error('❌ Gmail email failed:', emailResult.error);
                        console.error('💡 Details:', emailResult.details);
                    }
                })
                .catch((emailError) => {
                    console.error('❌ Email sending error:', emailError);
                });
        })
        .catch((error) => {
            console.error("Database save error:", error);
            res.status(500).json({ success: false, error: "Failed to save report. Please try again." });
        });
});

// Case tracking endpoint
app.get("/track/:caseId", (req, res) => {
    const { caseId } = req.params;
    
    yodhavmodal.findOne({ caseId })
        .select('caseId name email location status createdAt -_id')
        .then((caseData) => {
            if (!caseData) {
                return res.status(404).json({ 
                    success: false, 
                    error: "Case ID not found. Please check your Case ID and try again." 
                });
            }
            res.json({ 
                success: true, 
                case: caseData 
            });
        })
        .catch((err) => {
            console.error("Case tracking error:", err);
            res.status(500).json({ 
                success: false, 
                error: "Error retrieving case information. Please try again." 
            });
        });
});

// Update case status endpoint (for admin)
app.put("/case/:caseId/status", (req, res) => {
    const { caseId } = req.params;
    const { status } = req.body;
    
    if (!['Pending', 'In Progress', 'Resolved'].includes(status)) {
        return res.status(400).json({ 
            success: false, 
            error: "Invalid status. Must be 'Pending', 'In Progress', or 'Resolved'." 
        });
    }
    
    yodhavmodal.findOneAndUpdate(
        { caseId }, 
        { status }, 
        { new: true }
    )
        .then((updatedCase) => {
            if (!updatedCase) {
                return res.status(404).json({ 
                    success: false, 
                    error: "Case ID not found." 
                });
            }
            res.json({ 
                success: true, 
                message: "Case status updated successfully",
                case: updatedCase 
            });
        })
        .catch((err) => {
            console.error("Status update error:", err);
            res.status(500).json({ 
                success: false, 
                error: "Error updating case status." 
            });
        });
});

// Cases locations aggregation endpoint for hotspot map
app.get("/cases/locations", (req, res) => {
    yodhavmodal.aggregate([
        {
            $group: {
                _id: "$location", // Group by pincode (location field)
                count: { $sum: 1 },
                cases: { 
                    $push: {
                        caseId: "$caseId",
                        name: "$name",
                        status: "$status",
                        createdAt: "$createdAt"
                    }
                }
            }
        },
        {
            $project: {
                pincode: "$_id",
                count: 1,
                cases: 1,
                _id: 0
            }
        },
        {
            $sort: { count: -1 } // Sort by count descending
        }
    ])
    .then((locations) => {
        // Add mock coordinates for each pincode
        const locationsWithCoords = locations.map(location => ({
            ...location,
            coordinates: getPincodeCoordinates(location.pincode)
        }));
        
        res.json({
            success: true,
            locations: locationsWithCoords,
            totalLocations: locationsWithCoords.length,
            totalCases: locationsWithCoords.reduce((sum, loc) => sum + loc.count, 0)
        });
    })
    .catch((err) => {
        console.error("Location aggregation error:", err);
        res.status(500).json({ 
            success: false, 
            error: "Error retrieving location data" 
        });
    });
});

// Mock function to convert pincode to coordinates (Kerala pincodes)
function getPincodeCoordinates(pincode) {
    // Handle null, undefined, or empty pincode
    if (!pincode || typeof pincode !== 'string') {
        return { lat: 10.8505, lng: 76.2711 }; // Default to Kerala center
    }
    
    // Clean pincode (remove spaces, ensure string)
    const cleanPincode = pincode.toString().trim();
    
    // Mock coordinates for common Kerala pincodes
    const pincodeCoords = {
        '695001': { lat: 8.5241, lng: 76.9366 }, // Thiruvananthapuram
        '682001': { lat: 9.9312, lng: 76.2673 }, // Kochi
        '673303': { lat: 11.2588, lng: 75.7804 }, // Kozhikode
        '680001': { lat: 10.5276, lng: 76.2144 }, // Thrissur
        '670011': { lat: 9.2648, lng: 76.8109 }, // Kollam
        '678001': { lat: 10.7905, lng: 76.6537 }, // Palakkad
        '670307': { lat: 11.881866, lng: 75.359938 }, // Kannur
        '685001': { lat: 9.5916, lng: 76.5222 }, // Idukki
        '689001': { lat: 9.3847, lng: 76.5747 }, // Pathanamthitta
        '679001': { lat: 11.1085, lng: 76.0711 }, // Malappuram
        '686001': { lat: 9.6615, lng: 76.7294 }, // Kottayam
        '670101': { lat: 12.0753, lng: 75.4951 }, // Kasaragod
        '676001': { lat: 10.9601, lng: 76.2301 }, // Thrissur Rural
        '683001': { lat: 10.0889, lng: 76.3528 }  // Ernakulam
    };
    
    // If pincode exists in our mock data, return it
    if (pincodeCoords[cleanPincode]) {
        return pincodeCoords[cleanPincode];
    }
    
    // Generate approximate coordinates for unknown pincodes within Kerala bounds
    const keralaBounds = {
        minLat: 8.2, maxLat: 12.8,
        minLng: 74.8, maxLng: 77.4
    };
    
    // Use pincode to generate consistent but pseudo-random coordinates
    const hash = cleanPincode.split('').reduce((a, b) => {
        a = ((a << 5) - a) + b.charCodeAt(0);
        return a & a;
    }, 0);
    
    const lat = keralaBounds.minLat + (Math.abs(hash) % 1000) / 1000 * (keralaBounds.maxLat - keralaBounds.minLat);
    const lng = keralaBounds.minLng + (Math.abs(hash * 2) % 1000) / 1000 * (keralaBounds.maxLng - keralaBounds.minLng);
    
    return { lat: parseFloat(lat.toFixed(4)), lng: parseFloat(lng.toFixed(4)) };
}

app.get("/viewall", (req, res) => {
    yodhavmodal.find()
        .then((items) => res.json(items))
        .catch((err) => res.status(500).json({ error: err.message }));
});

// Email API endpoints
app.post("/api/send-confirmation", async (req, res) => {
    try {
        const { name, email, caseDetails } = req.body;

        if (!name || !email || !caseDetails) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields',
                message: 'Please provide name, email, and caseDetails'
            });
        }

        const emailResult = await sendConfirmationEmail(name.trim(), email.trim(), caseDetails.trim(), 'CASE-' + uuidv4().substring(0, 8).toUpperCase());

        if (emailResult.success) {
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
            return res.status(500).json({
                success: false,
                error: 'Failed to send confirmation email',
                message: emailResult.error
            });
        }
    } catch (error) {
        console.error('❌ Error in send-confirmation:', error);
        return res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: error.message
        });
    }
});

app.get("/api/test-email-config", async (req, res) => {
    try {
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
});

// Admin Registration
// POST /api/admin/register
app.post('/api/admin/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'Username and password are required' });
        }

        const existing = await Admin.findOne({ username: username.trim() });
        if (existing) {
            return res.status(409).json({ success: false, message: 'Username already exists' });
        }

        const hashed = await bcrypt.hash(password, 10);
        await Admin.create({ username: username.trim(), password: hashed });
        return res.status(201).json({ success: true, message: 'Registration successful' });
    } catch (error) {
        console.error('Admin register error:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

// Admin Login
// POST /api/admin/login
app.post('/api/admin/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'Username and password are required' });
        }

        const admin = await Admin.findOne({ username: username.trim() });
        if (!admin) {
            return res.status(401).json({ success: false, message: 'Invalid username or password' });
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid username or password' });
        }

        return res.json({ success: true, message: 'Login successful' });
    } catch (error) {
        console.error('Admin login error:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

app.post("/api/send-test-email", async (req, res) => {
    try {
        const { testEmail } = req.body;

        if (!testEmail) {
            return res.status(400).json({
                success: false,
                error: 'Missing test email address'
            });
        }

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
                message: emailResult.error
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
});

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📱 Access your app at: http://localhost:${PORT}`);
});



