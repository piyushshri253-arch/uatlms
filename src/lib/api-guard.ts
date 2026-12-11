import { NextResponse } from 'next/server';
import { requireAdminApi, AuthSessionUser } from './auth';
import { prisma } from './prisma';
import { AdminPermissionKey } from './admin-permissions';

export interface GuardedAdminSession {
  user: AuthSessionUser;
  activeFacilityId: string;
  facility: {
    id: string;
    name: string;
    slug: string;
  };
}

/**
 * Backend authorization guard for Admin API routes.
 * In UAT passwordless mode, automatically resolves an active Admin/Super Admin session.
 */
export async function requireAdminApiGuard(
  permissionKey?: AdminPermissionKey | string,
  reqFacilityId?: string | null
): Promise<{ errorResponse?: NextResponse; sessionData?: GuardedAdminSession }> {
  try {
    const session = await requireAdminApi();

    let companyOrg = await prisma.organization.findFirst({
      select: { id: true, name: true, slug: true }
    });
    if (!companyOrg) {
      companyOrg = await prisma.organization.create({
        data: {
          name: 'MORENA TEACH LMS',
          slug: 'morena-teach'
        },
        select: { id: true, name: true, slug: true }
      });
    }

    return {
      sessionData: {
        user: session,
        activeFacilityId: companyOrg.id,
        facility: companyOrg
      }
    };
  } catch (err: any) {
    return {
      errorResponse: NextResponse.json(
        { error: err.message || 'Authentication required' },
        { status: 401 }
      )
    };
  }
}
