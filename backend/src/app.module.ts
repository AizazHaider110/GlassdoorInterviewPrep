import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { CompaniesModule } from './companies/companies.module';
import { QuestionsModule } from './questions/questions.module';
import { FavoritesModule } from './favorites/favorites.module';
import { ContributionsModule } from './contributions/contributions.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    CompaniesModule,
    QuestionsModule,
    FavoritesModule,
    ContributionsModule,
  ],
})
export class AppModule {}
