import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CompaniesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const companies = await this.prisma.company.findMany({
      include: {
        _count: {
          select: { questions: true },
        },
      },
      orderBy: { name: 'asc' },
    });

    return companies.map((company) => ({
      ...company,
      questionCount: company._count.questions,
    }));
  }

  async findBySlug(slug: string) {
    const company = await this.prisma.company.findUnique({
      where: { slug },
      include: {
        _count: {
          select: { questions: true },
        },
      },
    });

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    return {
      ...company,
      questionCount: company._count.questions,
    };
  }

  async getQuestions(
    slug: string,
    type?: string,
    difficulty?: string,
    search?: string,
  ) {
    const company = await this.prisma.company.findUnique({
      where: { slug },
    });

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    const where: any = { companyId: company.id };

    if (type && type !== 'all') {
      where.questionType = type;
    }

    if (difficulty && difficulty !== 'all') {
      where.difficulty = difficulty;
    }

    if (search) {
      where.questionText = {
        contains: search,
        mode: 'insensitive',
      };
    }

    const questions = await this.prisma.interviewQuestion.findMany({
      where,
      orderBy: { id: 'desc' },
    });

    const typeCounts = await this.prisma.interviewQuestion.groupBy({
      by: ['questionType'],
      where: { companyId: company.id },
      _count: true,
    });

    const counts = {
      all: await this.prisma.interviewQuestion.count({ where: { companyId: company.id } }),
      technical: 0,
      behavioral: 0,
      hr: 0,
    };

    typeCounts.forEach((tc) => {
      if (tc.questionType in counts) {
        counts[tc.questionType as keyof typeof counts] = tc._count;
      }
    });

    return {
      company,
      questions,
      typeCounts: counts,
    };
  }

  async getContributedQuestions(slug: string, userId?: number) {
    const company = await this.prisma.company.findUnique({
      where: { slug },
    });

    if (!company) {
      return [];
    }

    return this.prisma.userContributedQuestion.findMany({
      where: {
        companyId: company.id,
        isApproved: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
