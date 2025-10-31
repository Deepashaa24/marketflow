# EventGrid - Organizer Dashboard

A SaaS platform for small event organizers (like farmer's markets and craft fairs) to manage vendor applications, payments, and stall layouts.

## Features

- **Modern Dashboard**: Clean and intuitive organizer dashboard
- **Event Management**: Create and manage multiple events
- **Vendor Tracking**: Track vendors and applications for each event
- **Advanced UI/UX**: Professional design with CSS Modules

## Design System

### Fonts
- **Headings**: Inter (weights: 600, 700)
- **Body/Paragraphs**: Lato (weights: 400, 700)

### Color Palette
- Primary Brand: `#4A90E2`
- Primary Brand Dark: `#357ABD`
- Accent Action: `#F5A623`
- Text Dark: `#2C3E50`
- Text Light: `#8492A6`
- Background Light: `#F9FAFC`
- Background White: `#FFFFFF`
- Border Color: `#E0E6ED`

## Tech Stack

- **Frontend**: React 18
- **Styling**: CSS Modules (NO Tailwind)
- **Backend**: Node.js + Express (to be implemented)
- **Database**: MongoDB (to be implemented)

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

The application will open at `http://localhost:3000`

### Project Structure

```
eventgrid/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.js
│   │   │   └── Sidebar.module.css
│   │   └── EventCard/
│   │       ├── EventCard.js
│   │       └── EventCard.module.css
│   ├── pages/
│   │   └── Dashboard/
│   │       ├── Dashboard.js
│   │       └── Dashboard.module.css
│   ├── styles/
│   │   └── global.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Next Steps

- Implement backend API with Express
- Set up MongoDB database
- Add authentication and authorization
- Create vendor management pages
- Implement payment processing
- Add stall layout designer

## License

Proprietary - All rights reserved
# marketflow
