# MechTrace - Operations Dashboard

MechTrace is a comprehensive operations dashboard built using React, Tailwind CSS, Axios, Lucid React, and React Router. The application helps manage industrial machines and parts, providing functionalities for part searches, machine registrations, and viewing technical drawings of parts.

## Features

- **Machine & Part Management**: Add, register, and search for machines and parts.
- **Inventory Tracking**: Keep track of parts and machines, including their status (linked/unlinked).
- **Interactive Dashboard**: View statistics of machines and parts in your system.
- **Technical Drawings**: View and download technical drawings of parts.
- **Responsive Design**: Fully responsive layout using Tailwind CSS.

## Technologies Used

- **React**: JavaScript library for building user interfaces.
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development.
- **Axios**: Promise-based HTTP client for making requests to the backend.
- **Lucid React**: Set of icons used throughout the app for better UI representation.
- **React Router**: Declarative routing for navigation in the app.

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed. If you don't have them, you can install them from the [official Node.js website](https://nodejs.org/).

### Installing Dependencies

1. Clone this repository:

   ```bash
   git clone https://github.com/Gourab-TCSAVD/MechTrace-Frontend
   cd mechtrace
   ```

2. Install the required dependencies:

   ```bash
   npm install
   ```

### Running the Application

To start the development server and launch the app in your browser:

```bash
npm start
```

The application will be available at [http://localhost:5173](http://localhost:5173).

### Backend Requirements

This project assumes that a backend API is running at `http://localhost:8000`. The API should handle routes such as:

* `GET /inventory/stats` - Fetches live inventory stats.
* `POST /parts/` - Adds a new part.
* `GET /parts/:partNumber` - Fetches details of a part by part number.
* `POST /machines/` - Registers a new machine.
* `GET /machines/details` - Fetches details of a machine and its associated parts.

Make sure the backend API is up and running for full functionality.

## Project Structure

```plaintext
src/
│
├── components/
│   ├── AddPart.jsx        # Component for adding new parts
│   ├── App.jsx            # Main app component with routing
│   ├── Landing.jsx        # Dashboard/landing page
│   ├── MachinePartsList.jsx # Component for viewing machine parts
│   ├── Machines.jsx       # Component for viewing and managing machines
│   ├── Navbar.jsx         # Navigation bar component
│   ├── NotFound.jsx       # 404 error page
│   ├── PartSearch.jsx     # Component for searching parts by number
│   ├── Parts.jsx          # Component for managing part inventory
│   ├── RegisterMachine.jsx # Component for registering new machines
│   └── StatItem.jsx       # Helper component for showing stats
│
├── App.css                # Global styles (Tailwind setup)
├── index.js               # React entry point
└── tailwind.config.js     # Tailwind CSS configuration
```

## Usage

* **Dashboard**: On the landing page, you can view live statistics for total machines, active parts, and unlinked parts.
* **Search by Part**: Use the `Search Part Catalog` feature to find parts by their part number.
* **Machine Registration**: Register new machines with a name, site location, and description.
* **Add New Parts**: Add parts to the inventory by filling out a form with part details and uploading a technical PDF.

