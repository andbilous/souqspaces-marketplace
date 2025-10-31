import { Controller, Get, Param, Query } from '@nestjs/common';
import { I18nService } from './i18n.service';

@Controller('i18n')
export class I18nController {
  constructor(private i18nService: I18nService) {}

  @Get('translations/:market/:language')
  async getTranslations(
    @Param('market') market: string,
    @Param('language') language: string,
  ) {
    return this.i18nService.getMarketTranslations(market, language);
  }

  @Get('translation/:market/:language/:key')
  async getTranslation(
    @Param('market') market: string,
    @Param('language') language: string,
    @Param('key') key: string,
  ) {
    return {
      key,
      value: this.i18nService.getTranslation(market, language, key),
    };
  }

  @Get('languages/:market')
  async getLanguages(@Param('market') market: string) {
    return {
      market,
      languages: this.i18nService.getMarketLanguages(market),
    };
  }

  @Get('category/:market/:language/:categorySlug')
  async getCategoryName(
    @Param('market') market: string,
    @Param('language') language: string,
    @Param('categorySlug') categorySlug: string,
  ) {
    return {
      categorySlug,
      name: this.i18nService.translateCategoryName(market, language, categorySlug),
    };
  }

  @Get('field/:market/:language/:fieldName')
  async getFieldLabel(
    @Param('market') market: string,
    @Param('language') language: string,
    @Param('fieldName') fieldName: string,
  ) {
    return {
      fieldName,
      label: this.i18nService.translateFieldLabel(market, language, fieldName),
    };
  }

  @Get('bulk/:market/:language')
  async translateKeys(
    @Param('market') market: string,
    @Param('language') language: string,
    @Query('keys') keys: string,
  ) {
    const keyArray = keys.split(',').map(k => k.trim());
    return this.i18nService.translateKeys(market, language, keyArray);
  }
}
