import { Schema, defineConfig } from 'sheets-lucid'

// Minimal configuration example for quick start
export default defineConfig({
  spreadsheetId: import.meta.env.VITE_SPREADSHEET_ID,
  auth: {
    apiKey: import.meta.env.VITE_API_KEY,
    oauth: {
      clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      scopes: [
        'https://www.googleapis.com/auth/spreadsheets',
        'https://www.googleapis.com/auth/drive.readonly'
      ]
    },
    preferredMode: 'api_key'
  },
  schemas: {
    users: Schema.create({
      id: Schema.number().primary().autoIncrement(),
      name: Schema.string().required(),
      email: Schema.string().required().unique().email(),
      status: Schema.enum(['active', 'inactive'] as const).default('active'),
      createdAt: Schema.dateTime(),
      updatedAt: Schema.dateTime(),
      deletedAt: Schema.dateTime().nullable()
    })
  }
})
