# Invoice Generator App

A simple and professional invoice generator built with React and Vite. Create, preview, and print invoices with ease.

## Features

- Easy-to-use form interface for entering invoice details
- Professional invoice preview
- Print functionality with automatic document title updating
- Editable amount field with INR currency formatting
- Responsive design with Bootstrap 5
- Formatted bank details with clear layout
- Smart date formatting for invoice and SOW dates
- Real-time preview updates

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd invoice-generator-web-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to the URL shown in the terminal (typically http://localhost:5173)

## Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Technologies Used

- React 18
- Vite
- Bootstrap 5
- React Hooks
- Modern JavaScript (ES6+)

## Project Structure

- `src/App.jsx` - Main application component with form and preview logic
- `src/App.css` - Application styles
- `public/` - Static assets
- `index.html` - Entry point

## Customization

You can customize the following in `src/App.jsx`:
- Initial form values in `initialState` including:
  - Sender and recipient details
  - Invoice details (number, dates, amount)
  - Bank account information
  - Notes and additional text
- Currency formatting in `formatINR` function
- Bank details formatting in `formatBankDetails` function
- Styling using Bootstrap classes and custom CSS
- Print layout and styling
