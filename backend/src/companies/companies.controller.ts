import { Controller, Get, Param, Query } from '@nestjs/common';
import { CompaniesService } from './companies.service';

@Controller('api/companies')
export class CompaniesController {
  constructor(private companiesService: CompaniesService) {}

  @Get()
  async findAll() {
    return this.companiesService.findAll();
  }

  @Get(':slug')
  async findBySlug(@Param('slug') slug: string) {
    return this.companiesService.findBySlug(slug);
  }

  @Get(':slug/questions')
  async getQuestions(
    @Param('slug') slug: string,
    @Query('type') type?: string,
    @Query('difficulty') difficulty?: string,
    @Query('q') search?: string,
  ) {
    return this.companiesService.getQuestions(slug, type, difficulty, search);
  }

  @Get(':slug/contributions')
  async getContributions(@Param('slug') slug: string) {
    return this.companiesService.getContributedQuestions(slug);
  }
}
