import { findOne, insertDoc, usersDb } from './db'

interface UserRecord {
  name: string
  email: string
  password: string
  createdAt: number
}

const SUPERADMIN_EMAIL = 'wahbehw@gmail.com'
const SUPERADMIN_PASSWORD = process.env.SUPERADMIN_PASSWORD || 'admin123'

async function ensureSuperAdmin() {
  const existing = await findOne<UserRecord>(usersDb, { email: SUPERADMIN_EMAIL })
  if (existing)
    return existing

  const record: UserRecord = {
    name: 'Super Admin',
    email: SUPERADMIN_EMAIL,
    password: SUPERADMIN_PASSWORD,
    createdAt: Date.now(),
  }
  await insertDoc(usersDb, record)
  return record
}

export function createUser(payload: { name: string, email: string, password: string }) {
  const email = payload.email.toLowerCase().trim()
  const record: UserRecord = {
    name: payload.name.trim(),
    email,
    password: payload.password,
    createdAt: Date.now(),
  }
  return insertDoc(usersDb, record).then(() => ({ email: record.email, name: record.name }))
}

export function verifyUser(payload: { email: string, password: string }) {
  const email = payload.email.toLowerCase().trim()

  return findOne<UserRecord>(usersDb, { email })
    .then(async (user) => {
      if (!user) {
        await ensureSuperAdmin()
        const seeded = await findOne<UserRecord>(usersDb, { email })
        if (!seeded)
          throw new Error('Invalid credentials')
        if (seeded.password !== payload.password)
          throw new Error('Invalid credentials')
        return { email: seeded.email, name: seeded.name }
      }

      if (user.password !== payload.password)
        throw new Error('Invalid credentials')

      return { email: user.email, name: user.name }
    })
}

// ensure superadmin exists on startup
ensureSuperAdmin().catch(() => {})
