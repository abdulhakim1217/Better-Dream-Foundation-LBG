import { NextRequest } from 'next/server'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const JWT_SECRET = process.env.ADMIN_JWT_SECRET || 'your-secret-key'

export interface AdminUser {
  id: number
  email: string
  full_name: string
  role: string
}

export interface AuthToken {
  userId: number
  email: string
  role: string
  iat: number
  exp: number
}

// Generate JWT token
export function generateToken(user: AdminUser): string {
  return jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role: user.role
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  )
}

// Verify JWT token
export function verifyToken(token: string): AuthToken | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AuthToken
  } catch (error) {
    return null
  }
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

// Verify password
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

// Extract token from request
export function getTokenFromRequest(request: NextRequest): string | null {
  // Try Authorization header first
  const authHeader = request.headers.get('authorization')
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7)
  }

  // Try cookie as fallback
  const cookie = request.cookies.get('admin-token')
  return cookie?.value || null
}

// Middleware to check admin authentication
export function requireAuth(handler: Function) {
  return async (request: NextRequest, ...args: any[]) => {
    const token = getTokenFromRequest(request)
    
    if (!token) {
      return Response.json({ error: 'Authentication required' }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return Response.json({ error: 'Invalid or expired token' }, { status: 401 })
    }

    // Add user info to request
    ;(request as any).user = decoded

    return handler(request, ...args)
  }
}

// Check if user has required role
export function requireRole(roles: string[]) {
  return (handler: Function) => {
    return async (request: NextRequest, ...args: any[]) => {
      const user = (request as any).user as AuthToken
      
      if (!user || !roles.includes(user.role)) {
        return Response.json({ error: 'Insufficient permissions' }, { status: 403 })
      }

      return handler(request, ...args)
    }
  }
}

// Combine auth and role checking
export function requireAuthAndRole(roles: string[]) {
  return (handler: Function) => {
    return requireAuth(requireRole(roles)(handler))
  }
}