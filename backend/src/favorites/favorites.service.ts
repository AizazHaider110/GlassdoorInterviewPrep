import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FavoritesService {
  constructor(private prisma: PrismaService) {}

  async getUserFavorites(userId: number) {
    const favoriteQuestions = await this.prisma.favoriteQuestion.findMany({
      where: { userId },
      include: {
        question: {
          include: {
            company: {
              select: { id: true, name: true, slug: true },
            },
          },
        },
      },
    });

    const favoriteCompanies = await this.prisma.favoriteCompany.findMany({
      where: { userId },
      include: {
        company: {
          include: {
            _count: { select: { questions: true } },
          },
        },
      },
    });

    return {
      questions: favoriteQuestions.map((fq) => fq.question),
      companies: favoriteCompanies.map((fc) => ({
        ...fc.company,
        questionCount: fc.company._count.questions,
      })),
    };
  }

  async getFavoriteQuestionIds(userId: number) {
    const favorites = await this.prisma.favoriteQuestion.findMany({
      where: { userId },
      select: { questionId: true },
    });
    return favorites.map((f) => f.questionId);
  }

  async getFavoriteCompanyIds(userId: number) {
    const favorites = await this.prisma.favoriteCompany.findMany({
      where: { userId },
      select: { companyId: true },
    });
    return favorites.map((f) => f.companyId);
  }

  async toggleQuestionFavorite(userId: number, questionId: number) {
    const question = await this.prisma.interviewQuestion.findUnique({
      where: { id: questionId },
    });

    if (!question) {
      throw new NotFoundException('Question not found');
    }

    const existing = await this.prisma.favoriteQuestion.findUnique({
      where: {
        userId_questionId: { userId, questionId },
      },
    });

    if (existing) {
      await this.prisma.favoriteQuestion.delete({
        where: { id: existing.id },
      });
      return { favorited: false, message: 'Question removed from favorites' };
    } else {
      await this.prisma.favoriteQuestion.create({
        data: { userId, questionId },
      });
      return { favorited: true, message: 'Question added to favorites' };
    }
  }

  async toggleCompanyFavorite(userId: number, companyId: number) {
    const company = await this.prisma.company.findUnique({
      where: { id: companyId },
    });

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    const existing = await this.prisma.favoriteCompany.findUnique({
      where: {
        userId_companyId: { userId, companyId },
      },
    });

    if (existing) {
      await this.prisma.favoriteCompany.delete({
        where: { id: existing.id },
      });
      return { favorited: false, message: `${company.name} removed from favorites` };
    } else {
      await this.prisma.favoriteCompany.create({
        data: { userId, companyId },
      });
      return { favorited: true, message: `${company.name} added to favorites` };
    }
  }
}
