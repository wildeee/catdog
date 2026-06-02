import session from 'express-session';

declare module 'express-session' {
  interface SessionData {
    adminAuthenticated?: boolean;
  }
}

export function createSessionMiddleware() {
  return session({
    secret: process.env.SESSION_SECRET ?? 'catdog-dev-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 8 * 60 * 60 * 1000,
    },
  });
}
