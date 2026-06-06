/**
 * Frontend Integration Example for SafeNet Email Confirmation
 * This file shows how to integrate the email confirmation API with your React frontend
 */

// Example 1: Basic fetch request to send confirmation email
const sendCaseConfirmation = async (formData) => {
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
            console.log('✅ Email sent successfully!');
            console.log('Case ID:', result.data.caseId);
            return {
                success: true,
                caseId: result.data.caseId,
                message: result.message
            };
        } else {
            console.error('❌ Email sending failed:', result.error);
            return {
                success: false,
                error: result.message || result.error
            };
        }
    } catch (error) {
        console.error('❌ Network error:', error);
        return {
            success: false,
            error: 'Network error. Please check your connection and try again.'
        };
    }
};

// Example 2: React component integration
const CaseSubmissionForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        details: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitResult, setSubmitResult] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitResult(null);

        try {
            // Send email confirmation
            const emailResult = await sendCaseConfirmation(formData);
            
            if (emailResult.success) {
                setSubmitResult({
                    type: 'success',
                    message: `Case submitted successfully! Your Case ID is: ${emailResult.caseId}`,
                    caseId: emailResult.caseId
                });
                
                // Reset form
                setFormData({ name: '', email: '', details: '' });
            } else {
                setSubmitResult({
                    type: 'error',
                    message: emailResult.error
                });
            }
        } catch (error) {
            setSubmitResult({
                type: 'error',
                message: 'An unexpected error occurred. Please try again.'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Name:</label>
                <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                />
            </div>
            
            <div>
                <label>Email:</label>
                <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                />
            </div>
            
            <div>
                <label>Case Details:</label>
                <textarea
                    value={formData.details}
                    onChange={(e) => setFormData({...formData, details: e.target.value})}
                    required
                    minLength={10}
                />
            </div>
            
            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Case'}
            </button>
            
            {submitResult && (
                <div className={`alert ${submitResult.type === 'success' ? 'alert-success' : 'alert-danger'}`}>
                    {submitResult.message}
                </div>
            )}
        </form>
    );
};

// Example 3: Test email configuration
const testEmailConfiguration = async () => {
    try {
        const response = await fetch('http://localhost:4001/api/test-email-config');
        const result = await response.json();
        
        if (result.success) {
            console.log('✅ Email configuration is working');
            return true;
        } else {
            console.error('❌ Email configuration failed:', result.message);
            return false;
        }
    } catch (error) {
        console.error('❌ Error testing email config:', error);
        return false;
    }
};

// Example 4: Send test email
const sendTestEmail = async (testEmailAddress) => {
    try {
        const response = await fetch('http://localhost:4001/api/send-test-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                testEmail: testEmailAddress
            })
        });

        const result = await response.json();
        
        if (result.success) {
            console.log('✅ Test email sent successfully!');
            console.log('Test Case ID:', result.data.caseId);
            return true;
        } else {
            console.error('❌ Test email failed:', result.message);
            return false;
        }
    } catch (error) {
        console.error('❌ Error sending test email:', error);
        return false;
    }
};

// Example 5: Integration with existing form submission
const handleFormSubmissionWithEmail = async (formData) => {
    try {
        // Step 1: Save to database (your existing endpoint)
        const saveResponse = await fetch('http://localhost:4001/yodh', {
            method: 'POST',
            body: formData // FormData with file upload
        });
        
        const saveResult = await saveResponse.json();
        
        if (saveResult.success) {
            // Step 2: Send confirmation email
            const emailResult = await sendCaseConfirmation({
                name: formData.get('name'),
                email: formData.get('email'),
                caseDetails: formData.get('details')
            });
            
            if (emailResult.success) {
                return {
                    success: true,
                    message: 'Case submitted and confirmation email sent!',
                    caseId: saveResult.caseId || emailResult.caseId
                };
            } else {
                // Case saved but email failed
                return {
                    success: true,
                    message: 'Case submitted successfully, but confirmation email failed to send.',
                    caseId: saveResult.caseId,
                    emailError: emailResult.error
                };
            }
        } else {
            return {
                success: false,
                error: 'Failed to submit case'
            };
        }
    } catch (error) {
        return {
            success: false,
            error: 'An unexpected error occurred'
        };
    }
};

export {
    sendCaseConfirmation,
    testEmailConfiguration,
    sendTestEmail,
    handleFormSubmissionWithEmail
};
