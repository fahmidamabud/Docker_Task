"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
const event_registry_1 = require("./automation/events/event-registry");
const order_created_event_1 = require("./automation/events/order-created.event");
const customer_registered_event_1 = require("./automation/events/customer-registered.event");
const payment_received_event_1 = require("./automation/events/payment-received.event");
async function bootstrap() {
    const logger = new common_1.Logger('Bootstrap');
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({
        transform: true,
        whitelist: true,
    }));
    app.enableCors();
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Automation Demo')
        .setDescription('Demo application showcasing the ERP automation module functionality')
        .setVersion('1.0')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api', app, document);
    (0, event_registry_1.registerEvent)(order_created_event_1.OrderCreatedEvent);
    (0, event_registry_1.registerEvent)(customer_registered_event_1.CustomerRegisteredEvent);
    (0, event_registry_1.registerEvent)(payment_received_event_1.PaymentReceivedEvent);
    const port = process.env.PORT || 3000;
    await app.listen(port);
    logger.log(`🚀 Application is running on: http://localhost:${port}`);
    logger.log(`📚 Swagger documentation available at: http://localhost:${port}/api`);
    logger.log(`🔧 Demo endpoints available at: http://localhost:${port}/demo/*`);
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
    const logger = new common_1.Logger('Bootstrap');
    logger.error('Failed to start application', error);
    process.exit(1);
});
//# sourceMappingURL=main.js.map