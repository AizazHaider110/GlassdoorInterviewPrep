import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateContributionDto } from './dto/contribution.dto';

@Injectable()
export class ContributionsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateContributionDto) {
    const company = await this.prisma.company.findUnique({
      where: { id: dto.companyId },
    });

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    return this.prisma.userContributedQuestion.create({
      data: {
        userId,
        companyId: dto.companyId,
        questionText: dto.questionText,
        role: dto.role || 'Software Engineer',
        questionType: dto.questionType || 'general',
        difficulty: dto.difficulty || 'medium',
        interviewDate: dto.interviewDate || '2024',
        experienceNotes: dto.experienceNotes,
        isApproved: true,
      },
      include: {
        company: {
          select: { id: true, name: true, slug: true },
        },
      },
    });
  }

  async getUserContributions(userId: number) {
    return this.prisma.userContributedQuestion.findMany({
      where: { userId },
      include: {
        company: {
          select: { id: true, name: true, slug: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getApprovedByCompany(companyId: number) {
    return this.prisma.userContributedQuestion.findMany({
      where: {
        companyId,
        isApproved: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
