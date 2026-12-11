/**
 * Authentication stub.
 *
 * Real authentication is intentionally not implemented yet. These functions
 * define the shape the rest of the app can depend on; swap the bodies for a
 * real provider (Auth.js, Better Auth, Clerk, ...) later. They fail closed:
 * no user is ever signed in until a provider is wired up.
 */

export type User = {
  id: string
  email: string
  name: string | null
}

export type Session = {
  user: User
  expiresAt: Date
}

export async function getSession(): Promise<Session | null> {
  return null
}

export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession()
  return session?.user ?? null
}

export async function isAuthenticated(): Promise<boolean> {
  return (await getSession()) !== null
}
