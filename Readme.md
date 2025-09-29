# Backend Template with TypeScript, Express, and Mongoose

A starter template for building backend applications using **Node.js**, **Express**, **Mongoose**, and **TypeScript**. This template helps you quickly set up a scalable API with MongoDB as the database.

## Table of Contents

* [Prerequisites](#prerequisites)
* [Installation](#installation)
* [Project Structure](#project-structure)
* [Configuration](#configuration)
* [Available Scripts](#available-scripts)
* [Environment Variables](#environment-variables)
* [API Endpoints](#api-endpoints)
* [Contributing](#contributing)

## Prerequisites

Before you start, ensure that you have the following installed:

* **Node.js** (v14 or higher)
* **MongoDB** (Local or Remote instance)
* **npm** or **yarn**

## Installation

Follow these steps to set up the project:

1. Clone the repository:

   ```bash
   git clone https://github.com/dee-raj/backend-ts.git
   cd backend-ts
   ```

2. Install dependencies using npm or yarn:

   Using `npm`:

   ```bash
   npm install
   ```

   Or using `yarn`:

   ```bash
   yarn install
   ```

3. Configure environment variables in `.env` file:

   ```bash
   touch .env
   ```

   Example `.env` file:

   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/your-database-name
   ```

## Project Structure

```plaintext
/backend-template-ts
│
├── src/                        # Source code directory
│   ├── controllers/            # API controllers
│   ├── models/                 # Mongoose models
│   ├── routes/                 # Express routes
│   ├── services/               # Business logic
│   ├── utils/                  # Utility functions (e.g., logging, validation)
│   ├── server.ts               # Main server file
│   └── app.ts                  # Express app setup (optional)
│
├── .env                        # Environment variables
├── package.json                # Project dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── README.md                   # Documentation (this file)
└── dist/                       # Compiled JavaScript files (output)
```

## Configuration

### TypeScript Configuration

The TypeScript configuration file (`tsconfig.json`) is set up to compile code for Node.js using ES6 modules. You can adjust settings in this file if needed.

### Environment Variables

Create a `.env` file in the root directory and provide the following values:

* `PORT`: Port on which the server will run.
* `MONGO_URI`: MongoDB connection string.

Example `.env` file:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/your-database-name
```

## Available Scripts

Here are the npm scripts available for use:

### Development Mode

To run the app in development mode using `nodemon` and `ts-node`, execute the following command:

```bash
npm run dev
```

This will start the server and automatically restart it when file changes are detected.

### Build

To compile TypeScript into JavaScript, use:

```bash
npm run build
```

This will compile the TypeScript files into the `dist` folder.

### Start in Production Mode

To run the compiled JavaScript code in production mode, use:

```bash
npm start
```

### Test

Currently, there's no test setup, but you can run the following to handle errors (you can set up tests later):

```bash
npm run test
```

## API Endpoints

Example routes are provided in `src/routes/`, and the controllers are set up in `src/controllers/`.

### Example Route

#### POST `/api/user`

* **Request Body**:

```json
 {
    "name":"Dhurbaraj",
    "email":"draj@test.com",
    "password":"Pass123"
}
```

* **Response**:

```json
  {
    "status": "success",
    "data": [
        {
            "_id": "68d7e1a67286276ff81e7388",
            "name": "Dhurbaraj",
            "email": "draj@test.com",
            "password": "Pass123",
            "__v": 0
        }
    ],
    "message": "Users retrieved successfully"
}
```

## Contributing

We welcome contributions to improve this template. If you'd like to contribute:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature-name`).
3. Make your changes and commit them (`git commit -am 'Add new feature'`).
4. Push your changes (`git push origin feature-name`).
5. Open a pull request.
\
