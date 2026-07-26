# Bird of Paradise

A Next.js application for managing and uploading gallery images with Vercel Blob storage integration.

## Features

- **Image Upload**: Upload images with validation (file type and size)
- **Blob Storage**: Images stored in Vercel Blob with public access
- **Image Deletion**: Delete images from blob storage
- **Type-safe**: Built with Next.js and modern JavaScript

## Tech Stack

- Next.js
- Vercel Blob Storage
- Node.js
- mongodb=gihangadatabase and blog storage I CREATED IT vercel of gihanga

## Setup

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables in `.env.local`:

   ```
   BLOB_READ_WRITE_TOKEN=your_vercel_blob_token
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

## API Endpoints

### POST `/api/upload`

Upload an image file.

**Request:**

- Form data with `file` field

**Response:**

```json
{
  "url": "https://...",
  "pathname": "gallery/...",
  "contentType": "image/...",
  "size": 12345
}
```

**Validations:**

- File must be an image (image/\*)
- Maximum file size: 4.5MB

### DELETE `/api/upload`

Delete an image from blob storage.

**Query Parameters:**

- `url` - The blob URL to delete

**Response:**

```json
{
  "message": "Image deleted successfully from blob storage",
  "deletedUrl": "https://..."
}
```

## Project Structure

```
app/
├── api/
│   ├── upload/
│   │   └── route.js      # Upload and delete endpoints
│   └── gallery/          # Gallery management
└── ...
```
## Error Handling

All endpoints include error handling with appropriate HTTP status codes:

- `400` - Bad request (missing file, invalid type, etc.)
- `500` - Server error (upload/deletion failure)
