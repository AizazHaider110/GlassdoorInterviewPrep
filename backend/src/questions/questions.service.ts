import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class QuestionsService {
  constructor(private prisma: PrismaService) {}

  async search(query: string, type?: string) {
    const where: any = {};

    if (query) {
      where.questionText = {
        contains: query,
        mode: 'insensitive',
      };
    }

    if (type && type !== 'all') {
      where.questionType = type;
    }

    return this.prisma.interviewQuestion.findMany({
      where,
      include: {
        company: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
      orderBy: { id: 'desc' },
      take: 100,
    });
  }

  async findById(id: number) {
    return this.prisma.interviewQuestion.findUnique({
      where: { id },
      include: {
        company: true,
      },
    });
  }
}
