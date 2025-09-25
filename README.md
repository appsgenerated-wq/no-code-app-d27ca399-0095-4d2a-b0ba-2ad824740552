# FlavorFind - Food App

This is a complete food discovery application built with React and powered exclusively by a Manifest backend.

## Features

- **User Authentication**: Secure signup and login for diners and restaurant owners.
- **Role-Based Access**: Distinct permissions for 'diner', 'owner', and 'admin' roles.
- **Restaurant Management**: Owners can create, update, and manage their restaurant listings.
- **Menu Management**: Owners can add and update menu items for their restaurants.
- **Public Browsing**: Anyone can browse restaurants and menus.
- **Auto-Generated Admin Panel**: Full administrative control over all data via the `/admin` interface.

## Tech Stack

- **Backend**: Manifest (YAML-based backend configuration)
- **Frontend**: React, Tailwind CSS
- **SDK**: `@mnfst/sdk` for all frontend-backend communication

## Getting Started

### Prerequisites

- Node.js and npm
- Manifest CLI

### Setup

1.  **Clone the repository:**
    ```sh
    git clone <repository_url>
    cd flavorfind-app
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Start the Manifest backend:**
    ```sh
    manifest start
    ```
    The backend will be running, typically on `http://localhost:3000`.

4.  **Run the React frontend:**
    ```sh
    npm run dev
    ```
    The frontend will be available at `http://localhost:5173`.

### Accessing the Admin Panel

-   Navigate to `http://localhost:3000/admin`.
-   Default credentials: `admin@manifest.build` / `admin`

### Demo Users
- **Diner**: `diner@demo.com` / `password`
- **Owner**: `owner@demo.com` / `password`
(Note: You may need to create these users via the signup or admin panel first.)