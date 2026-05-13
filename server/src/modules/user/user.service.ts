import prisma from '../../database/prisma';

export const getUserById = async (userId: number) => {
  return prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true },
  });
};
