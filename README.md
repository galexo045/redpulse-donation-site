# RedPulse

RedPulse is a web application designed to connect individuals who need blood donations with volunteers willing to donate. The platform allows users to register as either requestors, volunteers, or both, facilitating a seamless process for blood donation requests and matches.

## Features

- **User Registration and Login**: Users can create an account by providing their name, contact number, email, blood group, sex, and locality. They can log in as a requestor, volunteer, or both.
  
- **Matching System**: The application analyzes the information provided by requestors and suggests matching volunteers based on locality and blood group.

- **Notification System**: Once a match is made, requestors receive an email notification, allowing volunteers to privately message them regarding the donation.

- **Volunteer Reward System**: Volunteers earn rewards based on the number of donations they complete:
  - Less than 5 donations: 1 Star
  - 5 to 10 donations: 2 Stars
  - More than 10 donations: 3 Stars
  This reward level is displayed on the volunteer's profile.

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js
- **Database**: MySQL
- **Deployment**: Vercel

## Project Structure

```
redpulse
├── public
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── profile.html
│   └── css
│       └── styles.css
├── src
│   ├── app.js
│   ├── db
│   │   └── database.sql
│   ├── controllers
│   │   ├── authController.js
│   │   ├── matchController.js
│   │   └── rewardController.js
│   ├── models
│   │   ├── userModel.js
│   │   └── donationModel.js
│   └── utils
│       └── emailService.js
├── package.json
├── vercel.json
└── README.md
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd redpulse
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up the database using the SQL schema provided in `src/db/database.sql`.

4. Start the application:
   ```
   node src/app.js
   ```

5. Access the application in your web browser at `http://localhost:3000`.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.