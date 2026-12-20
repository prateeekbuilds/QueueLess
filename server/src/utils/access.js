import prisma from './prisma.js';
import AppError from './AppError.js';

/**
 * Tenant-scoped authorization helpers.
 *
 * The role middleware only answers "what kind of user is this?". These helpers
 * answer "does this user belong to THIS business?" so that staff/admins of one
 * business can never read or operate another business's data.
 */

const isPlatformAdmin = (user) => user?.role === 'PLATFORM_ADMIN';

/**
 * @param {string} businessId
 * @param {{id:string, role:string}} user
 * @param {{ ownerOnly?: boolean }} [opts]
 */
export const assertBusinessAccess = async (businessId, user, { ownerOnly = false } = {}) => {
  const business = await prisma.business.findUnique({
    where: { id: businessId },
    include: { staff: { select: { userId: true } } },
  });

  if (!business) throw AppError.notFound('Business not found');
  if (isPlatformAdmin(user)) return business;

  const isOwner = business.ownerId === user.id;
  const isStaff = business.staff.some((s) => s.userId === user.id);

  if (!isOwner && (ownerOnly || !isStaff)) {
    throw AppError.forbidden('You do not have access to this business');
  }
  return business;
};

export const assertQueueAccess = async (queueId, user, opts = {}) => {
  const queue = await prisma.queue.findUnique({
    where: { id: queueId },
    select: { id: true, businessId: true, status: true },
  });
  if (!queue) throw AppError.notFound('Queue not found');
  await assertBusinessAccess(queue.businessId, user, opts);
  return queue;
};

export const assertEntryAccess = async (entryId, user, opts = {}) => {
  const entry = await prisma.queueEntry.findUnique({
    where: { id: entryId },
    include: { queue: { select: { id: true, businessId: true } } },
  });
  if (!entry) throw AppError.notFound('Queue entry not found');
  await assertBusinessAccess(entry.queue.businessId, user, opts);
  return entry;
};
