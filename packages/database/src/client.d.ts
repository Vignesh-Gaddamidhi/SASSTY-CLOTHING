import { PrismaClient } from "@prisma/client";
declare global {
  var prismaGlobal: PrismaClient | undefined;
}
export declare const prisma: PrismaClient<
  import("@prisma/client").Prisma.PrismaClientOptions,
  never,
  import("@prisma/client/runtime/library").DefaultArgs
>;
export * from "@prisma/client";
export * from "./redis";
//# sourceMappingURL=client.d.ts.map
