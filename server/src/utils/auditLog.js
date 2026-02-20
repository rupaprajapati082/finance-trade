import AdminAuditLog from '../models/AdminAuditLog.js';

export const logAdminAction = async (adminId, action, target, details = {}) => {
  try {
    await AdminAuditLog.create({
      adminId,
      action,
      target,
      details,
    });
  } catch (err) {
    console.error('Audit log error:', err.message);
  }
};
