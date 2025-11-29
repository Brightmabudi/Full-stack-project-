import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS so your Frontend (localhost:3000) can talk to this Backend
  app.enableCors();
  
  // Start on Port 4000
  await app.listen(4000);
  console.log(`🚀 Application is running on: http://localhost:4000`);
}
bootstrap();