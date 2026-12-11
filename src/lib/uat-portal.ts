export type UatPortal =
  | 'SUPER_ADMIN'
  | 'ADMIN'
  | 'REVIEWER'
  | 'INSTRUCTOR'
  | 'SEO'
  | 'SALES'
  | 'STUDENT';

export function detectPortalFromPath(pathname?: string | null): UatPortal | null {
  if (!pathname) return null;
  const p = pathname.toLowerCase();

  if (p === '/super-admin' || p.startsWith('/super-admin/') || p.startsWith('/api/super-admin')) {
    return 'SUPER_ADMIN';
  }
  if (p === '/admin' || p.startsWith('/admin/') || p.startsWith('/api/admin')) {
    return 'ADMIN';
  }
  if (
    p === '/reviewer' ||
    p.startsWith('/reviewer/') ||
    p === '/auditor' ||
    p.startsWith('/auditor/') ||
    p.startsWith('/api/reviewer') ||
    p.startsWith('/instructor/courses/preview/')
  ) {
    return 'REVIEWER';
  }
  if (p === '/instructor' || p.startsWith('/instructor/') || p.startsWith('/api/instructor')) {
    return 'INSTRUCTOR';
  }
  if (p === '/seo' || p.startsWith('/seo/') || p.startsWith('/api/seo')) {
    return 'SEO';
  }
  if (p === '/sales' || p.startsWith('/sales/') || p.startsWith('/api/sales')) {
    return 'SALES';
  }
  if (
    p === '/student' ||
    p.startsWith('/student/') ||
    p === '/dashboard' ||
    p.startsWith('/dashboard/') ||
    p === '/lms' ||
    p.startsWith('/lms/') ||
    p === '/learning' ||
    p.startsWith('/learning/') ||
    p === '/learn' ||
    p.startsWith('/learn/') ||
    p === '/user' ||
    p.startsWith('/user/') ||
    p === '/checkout' ||
    p.startsWith('/checkout/') ||
    p.startsWith('/api/student')
  ) {
    return 'STUDENT';
  }

  return null;
}

export function detectUatPortal(pathname: string, referer?: string | null): UatPortal {
  const fromPath = detectPortalFromPath(pathname);
  if (fromPath) return fromPath;

  if (referer) {
    try {
      const refPath = new URL(referer).pathname;
      const fromRef = detectPortalFromPath(refPath);
      if (fromRef) return fromRef;
    } catch {
      const fromRef = detectPortalFromPath(referer);
      if (fromRef) return fromRef;
    }
  }

  return 'STUDENT';
}

export function getDirectPortalRedirectForLoginPath(
  pathname: string,
  callbackUrl?: string | null
): string | null {
  const safeCallback =
    callbackUrl &&
    callbackUrl.startsWith('/') &&
    !callbackUrl.startsWith('//') &&
    !callbackUrl.includes('login') &&
    !callbackUrl.includes('signup') &&
    !callbackUrl.includes('register')
      ? callbackUrl
      : null;

  if (
    pathname === '/login' ||
    pathname === '/signup' ||
    pathname === '/register' ||
    pathname === '/lms/login' ||
    pathname === '/lms/register' ||
    pathname === '/learning/login' ||
    pathname === '/learning/register'
  ) {
    return safeCallback || '/student/learning';
  }

  if (pathname === '/admin/login') {
    return safeCallback || '/admin';
  }

  if (pathname === '/super-admin/login') {
    return safeCallback || '/super-admin';
  }

  if (
    pathname === '/reviewer/login' ||
    pathname === '/reviewer/signup' ||
    pathname === '/auditor/login' ||
    pathname === '/auditor/signup'
  ) {
    return safeCallback || '/reviewer';
  }

  if (pathname === '/instructor/login' || pathname === '/instructor/signup') {
    return safeCallback || '/instructor';
  }

  if (pathname === '/seo/login') {
    return safeCallback || '/seo';
  }

  if (pathname === '/sales/login' || pathname === '/sales/register') {
    return safeCallback || '/sales/dashboard';
  }

  return null;
}
