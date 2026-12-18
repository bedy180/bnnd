import "server-only";

export const ADMINS = [
  { id: "admin-1", name: "مدير الجمعية", role: "الإدارة العامة", codeEnv: "ADMIN_1_CODE" },
  { id: "admin-2", name: "مسؤول المبادرات", role: "إدارة المبادرات", codeEnv: "ADMIN_2_CODE" },
  { id: "admin-3", name: "منسق الفريق", role: "تنسيق الفريق", codeEnv: "ADMIN_3_CODE" },
] as const;

export type AdminIdentity = { id: string; name: string; role: string };
