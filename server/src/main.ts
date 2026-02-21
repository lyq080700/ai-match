import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { loadConfig } from './common/config/config.service';
import { LoggerService } from './common/logger/logger.service';
import { AllExceptionsFilter } from './common/filters/exception.filter';

async function bootstrap() {
  const config = loadConfig();
  const logger = new Logger('Bootstrap');
  
  const app = await NestFactory.create(AppModule, {
    logger: new LoggerService(),
  });
  
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
  }));

  app.useGlobalFilters(new AllExceptionsFilter());

  app.enableCors();

  const swaggerConfig = new DocumentBuilder()
    .setTitle('AI Match API')
    .setDescription('相亲匹配系统 API 文档')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document);

  const port = config.server.port;
  await app.listen(port);
  logger.log(`Server running on http://localhost:${port}`);
  logger.log(`API Docs available at http://localhost:${port}/api/docs`);
}

bootstrap();
