import { Prisma } from "@prisma/client";
import { prisma } from "../utils/prisma";

export async function listClients(search?: string) {
  const keyword = search?.trim();
  return prisma.client.findMany({
    where: keyword
      ? {
          OR: [
            { name: { contains: keyword, mode: "insensitive" } },
            { identityNo: { contains: keyword, mode: "insensitive" } },
            { email: { contains: keyword, mode: "insensitive" } },
            { phone: { contains: keyword, mode: "insensitive" } }
          ]
        }
      : undefined,
    include: {
      cases: {
        include: {
          mainLawyer: { select: { id: true, name: true } },
          client: true
        },
        orderBy: { acceptedAt: "desc" }
      }
    },
    orderBy: { updatedAt: "desc" }
  });
}

export async function getClient(id: string) {
  return prisma.client.findUnique({
    where: { id },
    include: {
      cases: {
        include: {
          mainLawyer: { select: { id: true, name: true } },
          client: true,
          documents: true,
          billings: true
        },
        orderBy: { acceptedAt: "desc" }
      },
      billings: true
    }
  });
}

export async function createClient(data: Prisma.ClientCreateInput) {
  return prisma.client.create({ data });
}

export async function updateClient(id: string, data: Prisma.ClientUpdateInput) {
  return prisma.client.update({ where: { id }, data });
}
