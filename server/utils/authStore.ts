interface UserRecord {
  name: string
  email: string
  password: string
  createdAt: number
}

const SUPERADMIN_EMAIL = 'wahbehw@gmail.com'
const SUPERADMIN_PASSWORD = process.env.SUPERADMIN_PASSWORD || 'admin123'

const users = new Map<string, UserRecord>()

// Seed a default superadmin so logins work across server restarts.
users.set(SUPERADMIN_EMAIL, {
  name: 'Super Admin',
  email: SUPERADMIN_EMAIL,
  password: SUPERADMIN_PASSWORD,
  createdAt: Date.now(),
})

export function createUser(payload: { name: string, email: string, password: string }) {
  const email = payload.email.toLowerCase().trim()
  if (users.has(email))
    throw new Error('User exists')

  const record: UserRecord = {
    name: payload.name.trim(),
    email,
    password: payload.password,
    createdAt: Date.now(),
  }
  users.set(email, record)
  return { email: record.email, name: record.name }
}

export function verifyUser(payload: { email: string, password: string }) {
  const email = payload.email.toLowerCase().trim()
  const user = users.get(email)
  if (!user)
    throw new Error('Invalid credentials')
  if (user.password !== payload.password)
    throw new Error('Invalid credentials')
  return { email: user.email, name: user.name }
}
