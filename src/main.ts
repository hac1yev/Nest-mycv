import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove any properties from the request that are NOT defined in your DTO
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
