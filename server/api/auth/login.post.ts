import { verifyUser } from '~/server/utils/authStore'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ email?: string; password?: string }>(event)
  if (!body?.email || !body?.password)
    throw createError({ statusCode: 400, statusMessage: 'Missing fields', data: { message: 'Missing fields' } })

  try {
    const user = verifyUser({
      email: body.email,
      password: body.password,
    })
    return { ok: true, user }
  }
  catch (err: any) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized', data: { message: 'Invalid credentials' } })
  }
})
