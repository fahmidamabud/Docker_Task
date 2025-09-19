import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';

// Import events
import { registerEvent } from './automation/events/event-registry';
import { OrderCreatedEvent } from './automation/events/order-created.event';
import { CustomerRegisteredEvent } from './automation/events/customer-registered.event';
import { PaymentReceivedEvent } from './automation/events/payment-received.event';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
  }));

  // Enable CORS for demo purposes
  app.enableCors();

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('Automation Demo')
    .setDescription('Demo application showcasing the ERP automation module functionality')
    .setVersion('1.0')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

   // ✅ Register events at startup
  registerEvent(OrderCreatedEvent);
  registerEvent(CustomerRegisteredEvent);
  registerEvent(PaymentReceivedEvent);

  const port = process.env.PORT || 3000;
  await app.listen(port);

  logger.log(`🚀 Application is running on: http://localhost:${port}`);
  logger.log(`📚 Swagger documentation available at: http://localhost:${port}/api`);
  logger.log(`🔧 Demo endpoints available at: http://localhost:${port}/demo/*`);
  
  // Provide helpful startup information
  logger.log('\n' + '='.repeat(60));
  logger.log('🎯 AUTOMATION DEMO - QUICK START GUIDE');
  logger.log('='.repeat(60));
  logger.log('1. Initialize demo data: POST /demo/initialize');
  logger.log('2. Simulate customer registration: POST /demo/customer-registration');
  logger.log('3. Simulate payment: POST /demo/payment/{orderId}');
  logger.log('4. View results: GET /demo/customers, /demo/orders, /demo/tasks');
  logger.log('5. Check stats: GET /demo/stats');
  logger.log('='.repeat(60));
}

bootstrap().catch((error) => {
  const logger = new Logger('Bootstrap');
  logger.error('Failed to start application', error);
  process.exit(1);
});