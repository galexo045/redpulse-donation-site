const db = require('../db/database'); // Assuming you have a database connection setup

exports.getRewardLevel = (donationCount) => {
    if (donationCount < 5) {
        return 1; // 1 star
    } else if (donationCount >= 5 && donationCount <= 10) {
        return 2; // 2 stars
    } else {
        return 3; // 3 stars
    }
};

exports.updateVolunteerRewards = async (volunteerId) => {
    try {
        const donations = await db.query('SELECT COUNT(*) as count FROM donations WHERE volunteer_id = ?', [volunteerId]);
        const donationCount = donations[0].count;
        const rewardLevel = this.getRewardLevel(donationCount);

        await db.query('UPDATE users SET reward_level = ? WHERE id = ?', [rewardLevel, volunteerId]);
        return rewardLevel;
    } catch (error) {
        throw new Error('Error updating volunteer rewards: ' + error.message);
    }
};