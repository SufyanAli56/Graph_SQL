import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    console.log('🚀 Starting NestJS application...');
    
    const app = await NestFactory.create(AppModule, {
      logger: ['error', 'warn', 'log', 'debug', 'verbose']
    });
    
    app.useGlobalPipes(new ValidationPipe());
    
    await app.listen(3000);
    console.log('✅ Application is running on: http://localhost:3000');
    console.log('✅ GraphQL Playground: http://localhost:3000/graphql');
  } catch (error) {
    console.error('❌ Failed to start application:', error);
    process.exit(1);
  }
}
bootstrap();