import { createUser } from '~/server/utils/authStore'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ name?: string, email?: string, password?: string }>(event)
  if (!body?.name || !body?.email || !body?.password)
    throw createError({ statusCode: 400, statusMessage: 'Missing fields', data: { message: 'Missing fields' } })

  try {
      const user = await createUser({
      name: body.name,
      email: body.email,
      password: body.password,
    })
    return { ok: true, user }
  }
  catch (err: any) {
    if (err?.message === 'User exists')
      throw createError({ statusCode: 409, statusMessage: 'User exists', data: { message: 'User already exists' } })

    throw createError({ statusCode: 400, statusMessage: 'Signup failed', data: { message: 'Signup failed' } })
  }
})
