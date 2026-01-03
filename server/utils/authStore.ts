interface UserRecord {
  name: string
  email: string
  password: string
  createdAt: number
}

const users = new Map<string, UserRecord>()

export function createUser(payload: { name: string; email: string; password: string }) {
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

export function verifyUser(payload: { email: string; password: string }) {
  const email = payload.email.toLowerCase().trim()
  const user = users.get(email)
  if (!user)
    throw new Error('Invalid credentials')
  if (user.password !== payload.password)
    throw new Error('Invalid credentials')
  return { email: user.email, name: user.name }
}
