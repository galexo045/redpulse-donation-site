const db = require('../db/database'); // Assuming you have a database connection setup
const emailService = require('../utils/emailService');

// Function to match requestors with volunteers
exports.matchRequestorToVolunteer = async (requestorId, bloodGroup, locality) => {
    try {
        // Query to find volunteers based on blood group and locality
        const volunteers = await db.query('SELECT * FROM users WHERE blood_group = ? AND locality = ? AND role = "volunteer"', [bloodGroup, locality]);

        if (volunteers.length > 0) {
            // Notify the requestor about the matching volunteers
            await notifyRequestor(requestorId, volunteers);
            return volunteers; // Return the list of matching volunteers
        } else {
            throw new Error('No volunteers found for the specified criteria.');
        }
    } catch (error) {
        throw new Error(`Error matching requestor: ${error.message}`);
    }
};

// Function to notify the requestor via email
const notifyRequestor = async (requestorId, volunteers) => {
    try {
        const requestor = await db.query('SELECT email FROM users WHERE id = ?', [requestorId]);
        if (requestor.length > 0) {
            const emailContent = generateEmailContent(volunteers);
            await emailService.sendEmail(requestor[0].email, 'Matching Volunteers Found', emailContent);
        }
    } catch (error) {
        throw new Error(`Error notifying requestor: ${error.message}`);
    }
};

// Function to generate email content for the requestor
const generateEmailContent = (volunteers) => {
    let content = 'The following volunteers have been matched with your request:\n\n';
    volunteers.forEach(volunteer => {
        content += `Name: ${volunteer.name}, Blood Group: ${volunteer.blood_group}, Locality: ${volunteer.locality}\n`;
    });
    return content;
};