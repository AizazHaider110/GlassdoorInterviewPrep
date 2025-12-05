import { Controller, Get, Param, Query, ParseIntPipe } from '@nestjs/common';
import { QuestionsService } from './questions.service';

@Controller('api/questions')
export class QuestionsController {
  constructor(private questionsService: QuestionsService) {}

  @Get('search')
  async search(
    @Query('q') query: string,
    @Query('type') type?: string,
  ) {
    return this.questionsService.search(query, type);
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.questionsService.findById(id);
  }
}
