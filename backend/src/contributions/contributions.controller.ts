import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ContributionsService } from './contributions.service';
import { CreateContributionDto } from './dto/contribution.dto';

@Controller('api/contributions')
export class ContributionsController {
  constructor(private contributionsService: ContributionsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  async create(@Request() req, @Body() dto: CreateContributionDto) {
    return this.contributionsService.create(req.user.id, dto);
  }

  @Get('mine')
  @UseGuards(AuthGuard('jwt'))
  async getMyContributions(@Request() req) {
    return this.contributionsService.getUserContributions(req.user.id);
  }
}
