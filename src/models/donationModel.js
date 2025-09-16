const donationModel = {
    donationId: null,
    donorId: null,
    requestorId: null,
    bloodGroup: '',
    donationDate: new Date(),
    status: 'pending', // can be 'pending', 'completed', or 'cancelled'
    notes: '',

    createDonation: function(donorId, requestorId, bloodGroup, notes) {
        this.donorId = donorId;
        this.requestorId = requestorId;
        this.bloodGroup = bloodGroup;
        this.notes = notes;
        // Logic to save this donation record to the database
    },

    updateDonationStatus: function(newStatus) {
        this.status = newStatus;
        // Logic to update the donation status in the database
    },

    getDonationDetails: function() {
        return {
            donationId: this.donationId,
            donorId: this.donorId,
            requestorId: this.requestorId,
            bloodGroup: this.bloodGroup,
            donationDate: this.donationDate,
            status: this.status,
            notes: this.notes
        };
    }
};

module.exports = donationModel;