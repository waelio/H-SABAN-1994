import { verifyUser } from '~/server/utils/authStore'
import { setSessionUser } from '~/server/utils/session'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ email?: string, password?: string }>(event)
  if (!body?.email || !body?.password)
    throw createError({ statusCode: 400, statusMessage: 'Missing fields', data: { message: 'Missing fields' } })

  try {
    const user = await verifyUser({
      email: body.email,
      password: body.password,
    })
    setSessionUser(event, user.email)
    return { ok: true, user }
  }
  catch (err: any) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized', data: { message: 'Invalid credentials' } })
  }
})
