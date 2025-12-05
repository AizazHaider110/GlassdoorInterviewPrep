import { Controller, Get, Post, Param, ParseIntPipe, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FavoritesService } from './favorites.service';

@Controller('api/favorites')
@UseGuards(AuthGuard('jwt'))
export class FavoritesController {
  constructor(private favoritesService: FavoritesService) {}

  @Get()
  async getUserFavorites(@Request() req) {
    return this.favoritesService.getUserFavorites(req.user.id);
  }

  @Get('question-ids')
  async getFavoriteQuestionIds(@Request() req) {
    return this.favoritesService.getFavoriteQuestionIds(req.user.id);
  }

  @Get('company-ids')
  async getFavoriteCompanyIds(@Request() req) {
    return this.favoritesService.getFavoriteCompanyIds(req.user.id);
  }

  @Post('questions/:id/toggle')
  async toggleQuestionFavorite(
    @Request() req,
    @Param('id', ParseIntPipe) questionId: number,
  ) {
    return this.favoritesService.toggleQuestionFavorite(req.user.id, questionId);
  }

  @Post('companies/:id/toggle')
  async toggleCompanyFavorite(
    @Request() req,
    @Param('id', ParseIntPipe) companyId: number,
  ) {
    return this.favoritesService.toggleCompanyFavorite(req.user.id, companyId);
  }
}
