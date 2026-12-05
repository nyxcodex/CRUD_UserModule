# User Enquiry CRUD

A full-stack enquiry management app. The React client lets you submit enquiries, view the list, edit an enquiry in a SweetAlert dialog, and delete an enquiry with a confirmation prompt. The Express API stores enquiry records in MongoDB through Mongoose.

## Screenshots

Add the screenshots at these paths to display them here:

### Complete page

![Complete enquiry page](docs/images/complete-page.png)

### Edit enquiry

![Edit enquiry dialog](docs/images/edit-enquiry.png)

## Requirements

- Node.js and npm
- A MongoDB database

## Setup

1. Install the API dependencies from the project root:

   ```powershell
   npm install
   ```

2. Create a `.env` file in the project root. Set your MongoDB connection string and API port:

   ```env
   DBURL=mongodb://127.0.0.1:27017/user-enquiry
   PORT=8020
   ```

   Replace `DBURL` with your MongoDB connection string. Keep `.env` private; it is excluded from version control.

3. Install the client dependencies:

   ```powershell
   cd client
   npm install
   ```

## Run locally

Open one terminal at the project root and start the API:

```powershell
node index.js
```

Open a second terminal in `client` and start Vite:

```powershell
npm run dev
```

Open the local URL printed by Vite. The client uses `http://localhost:8020` for the API by default. If the API runs on a different port or host, set `VITE_API_URL` in `client/.env`, for example:

```env
VITE_API_URL=http://localhost:3000
```

Restart Vite after changing its environment file.

## API endpoints

The API base path is `/api/website/enquiry`.

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/insert` | Create an enquiry |
| `GET` | `/view` | List enquiries |
| `PUT` | `/update/:id` | Update an enquiry |
| `DELETE` | `/delete/:id` | Delete an enquiry |

Each enquiry has a name, email, phone number, and message. Email addresses must be unique.

## Client checks

Run these from the `client` directory:

```powershell
npm run lint
npm run build
```
