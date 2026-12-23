/**
 * Audit logging (spec §26) — every sensitive action recorded:
 * who · what · when · from where · before · after.
 * NEVER log passwords, tokens or secrets.
 */
import { db } from "@/lib/db";

export type AuditInput = {
  actorEmail: string;
  actorRole: string;
  action: "LOGIN" | "LOGIN_FAILED" | "LOGOUT" | "UPDATE" | "CREATE" | "DELETE" | "STATUS_CHANGE" | "EXPORT" | "PASSWORD_CHANGE";
  entity: string;
  entityId?: string;
  before?: unknown;
  after?: unknown;
  ip?: string;
  userAgent?: string;
};

export async function audit(input: AuditInput) {
  try {
    await db.auditLog.create({
      data: {
        actorEmail: input.actorEmail,
        actorRole: input.actorRole,
        action: input.action,
        entity: input.entity,
        entityId: input.entityId,
        before: input.before !== undefined ? JSON.stringify(input.before).slice(0, 4000) : undefined,
        after: input.after !== undefined ? JSON.stringify(input.after).slice(0, 4000) : undefined,
        ip: input.ip,
        userAgent: input.userAgent?.slice(0, 300),
      },
    });
  } catch (e) {
    // Audit must never break the request path — log and continue
    console.error("[audit] failed to persist audit event", e);
  }
}
