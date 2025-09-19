# Automation Module Demo

This demo project showcases the **ERP Automation Module** functionality in a standalone NestJS application. It demonstrates how the automation system works with real workflows, commands, queries, and event handling.

## 🎯 What This Demo Shows

The automation module provides a **declarative workflow system** that automatically executes commands and queries in response to domain events:

- **Decorator-based registration** of commands and queries
- **Event-driven workflow execution** 
- **Dynamic parameter evaluation** with Handlebars expressions
- **Type-safe DTO validation**
- **JSON-based workflow definitions**

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Application
```bash
npm run start:dev
```

The application will start on `http://localhost:3000` with:
- **API Documentation**: http://localhost:3000/api
- **Demo Endpoints**: http://localhost:3000/demo/*

### 3. Initialize Demo Data
```bash
# Basic demo data (minimal)
curl -X POST http://localhost:3000/demo/initialize

# OR comprehensive seed data (recommended)
curl -X POST http://localhost:3000/demo/seed
```

### 4. Run Demo Scenarios

#### Scenario 1: Customer Registration Automation
```bash
# Trigger customer registration event
curl -X POST http://localhost:3000/demo/customer-registration

# Check generated tasks
curl http://localhost:3000/demo/tasks

# Check customers
curl http://localhost:3000/demo/customers
```

#### Scenario 2: Payment Processing Automation
```bash
# Get available orders
curl http://localhost:3000/demo/orders

# Trigger payment for order ID 1
curl -X POST http://localhost:3000/demo/payment/1

# Check the logs for email automation
```

#### View Results
```bash
# Get statistics
curl http://localhost:3000/demo/stats

# View all data
curl http://localhost:3000/demo/customers
curl http://localhost:3000/demo/orders  
curl http://localhost:3000/demo/tasks
curl http://localhost:3000/demo/task-types

# Or use full CRUD endpoints
curl http://localhost:3000/customers
curl http://localhost:3000/orders
curl http://localhost:3000/tasks
curl http://localhost:3000/task-types
```

## 🔧 Architecture Overview

### Core Components

#### 1. **AutomationModule**
Central module that orchestrates the entire automation system:
- `WorkflowExecutionService` - Executes workflows for events
- `ExpressionEvaluatorService` - Processes Handlebars expressions  
- `AutomationDiscoveryService` - Discovers registered commands/queries
- `WorkflowDefinitionsLoaderService` - Loads JSON workflow definitions

#### 2. **Decorators**
Type-safe registration system:
```typescript
@AutoRegisterCommand('createWelcomeTask', CreateWelcomeTaskDto)
export class CreateWelcomeTaskCommand {
  // Command implementation
}

@AutoRegisterQuery('getCustomer', GetCustomerDto) 
export class GetCustomerQuery {
  // Query implementation
}
```

#### 3. **Event System**
Domain events trigger workflow execution:
```typescript
export class CustomerRegisteredEvent implements DomainEventWithData {
  name = EventNames.CustomerRegistered;
  
  constructor(
    public customerId: number,
    public email: string
  ) {}
}
```

#### 4. **Workflow Definitions** 
JSON-based workflow configuration with Handlebars expressions:
```json
{
  "id": "100",
  "name": "Welcome New Customer",
  "nodes": [
    {
      "name": "start",
      "type": "domainEvent", 
      "parameters": { "event_type": "CustomerRegisteredEvent" }
    },
    {
      "name": "get_customer",
      "type": "query.getCustomer",
      "parameters": { "customerId": "{{start.data.customerId}}" }
    },
    {
      "name": "create_task", 
      "type": "command.createWelcomeTask",
      "parameters": {
        "customerId": "{{start.data.customerId}}",
        "note": "{{fn:concat 'Welcome ' get_customer.data.name}}"
      }
    }
  ]
}
```

## 🎪 Demo Workflows

### Workflow 1: Customer Welcome Process
**Trigger**: `CustomerRegisteredEvent`

**Steps**:
1. **Event**: Customer registers
2. **Query**: Get customer details  
3. **Command**: Create welcome task
4. **Command**: Send welcome email

**Features Demonstrated**:
- Event-driven workflow execution
- Data passing between nodes (`{{start.data.customerId}}`)
- Handlebars expressions (`{{fn:concat}}`)
- Parallel command execution

### Workflow 2: Payment Confirmation Process  
**Trigger**: `PaymentReceivedEvent`

**Steps**:
1. **Event**: Payment received
2. **Query**: Get order details
3. **Query**: Get customer details  
4. **Command**: Send confirmation email

**Features Demonstrated**:
- Sequential workflow execution
- Complex data queries
- Dynamic email content generation

## 🛠 Handlebars Expression Examples

The demo showcases various Handlebars helper functions:

```javascript
// String operations
"{{fn:concat 'Welcome ' get_customer.data.name}}"
"{{fn:upper start.data.status}}"

// Date operations  
"{{fn:formatDate (fn:now) 'date'}}"
"{{fn:addDays (fn:today) 7}}"

// Conditionals
"{{fn:ifEquals start.data.priority 'urgent' 'high' 'normal'}}"

// Utilities
"{{fn:uuid}}"
"{{fn:coalesce start.data.note 'Default note'}}"
```

## 🔍 Monitoring & Debugging

### Application Logs
Watch the logs to see workflow execution:
```bash
npm run start:dev
# Look for log messages like:
# [WorkflowExecutionService] Executing workflow: Welcome New Customer
# [CreateWelcomeTaskHandler] Creating welcome task for customer 123
# [SendEmailHandler] EMAIL SENT: Welcome to our platform!
```

### API Endpoints for Inspection

**Get Statistics**:
```bash
curl http://localhost:3000/demo/stats
# Returns: { customers: 3, orders: 3, tasks: 1, pendingTasks: 1 }
```

**View Generated Data**:
```bash
# See all customers created
curl http://localhost:3000/demo/customers

# See tasks created by automation
curl http://localhost:3000/demo/tasks
```

## 🏗 Extending the Demo

### Adding New Commands
1. Create DTO class with validation:
```typescript
export class CreateInvoiceDto {
  @IsNumber() orderId: number;
  @IsString() template: string;
}
```

2. Create command with decorator:
```typescript
@AutoRegisterCommand('createInvoice', CreateInvoiceDto)
export class CreateInvoiceCommand implements ICommandWithDto<CreateInvoiceDto> {
  static fromDto(dto: CreateInvoiceDto): CreateInvoiceCommand {
    return new CreateInvoiceCommand(dto.orderId, dto.template);
  }
}
```

3. Create command handler:
```typescript
@CommandHandler(CreateInvoiceCommand)  
export class CreateInvoiceHandler implements ICommandHandler<CreateInvoiceCommand> {
  async execute(command: CreateInvoiceCommand): Promise<void> {
    // Implementation
  }
}
```

4. Use in workflow JSON:
```json
{
  "type": "command.createInvoice",
  "parameters": {
    "orderId": "{{start.data.orderId}}",
    "template": "standard"
  }
}
```

### Adding New Workflows
Edit `src/automation/workflow-definitions.json` to add new workflow definitions with different event triggers and node configurations.

## 📁 Project Structure

```
src/
├── automation/           # Core automation module
│   ├── commands/        # Auto-registered commands
│   ├── queries/         # Auto-registered queries  
│   ├── events/          # Domain events
│   ├── services/        # Core automation services
│   └── workflow-definitions.json
├── demo/                # Demo-specific code
│   ├── handlers/        # Command/Query handlers
│   ├── demo.service.ts  # Demo business logic
│   └── demo.controller.ts
├── entities/            # TypeORM entities (Customer, Order, Task, TaskType)
├── customers/           # Customer CRUD module
├── orders/              # Order CRUD module  
├── tasks/               # Task CRUD module
├── task-types/          # TaskType CRUD module
├── database/
│   └── seeds/          # Database seeding system
├── config/              # Configuration files
└── main.ts              # Application bootstrap
```

## 🎯 Key Learning Points

1. **Decorator-Based Registration**: Commands and queries self-register using decorators
2. **Type Safety**: Full TypeScript support with DTO validation
3. **Expression Evaluation**: Dynamic parameter resolution with Handlebars
4. **Event-Driven**: Workflows trigger automatically from domain events
5. **JSON Configuration**: Workflows defined declaratively without code changes
6. **CQRS Integration**: Seamless integration with NestJS CQRS module

## 🧪 Testing the Features

The demo is designed to showcase real-world automation scenarios. Try these experiments:

1. **Register multiple customers** and see how each triggers the welcome workflow
2. **Process payments** for different orders and observe the email automation
3. **Check the generated tasks** to see how automation creates actionable items
4. **Monitor the logs** to understand workflow execution flow
5. **Modify workflow definitions** and restart to see changes take effect

## 💡 Production Considerations

This demo uses:
- **SQL Server** database (configurable via environment variables)
- **Console logging** for email sending (instead of real SMTP)
- **Simplified error handling** for demo clarity
- **Comprehensive CRUD operations** for all entities
- **Seed data system** for realistic sample data

For production use, you would:
- Implement real email sending with SMTP
- Add comprehensive error handling and retry logic
- Include authentication and authorization
- Add monitoring and alerting
- Implement workflow versioning and rollback
- Add data validation and business rules
- Implement audit logging

## 🗄️ Database & CRUD Features

The application now includes full CRUD (Create, Read, Update, Delete) operations for:

### **Customers**
- Complete customer management
- Email uniqueness validation  
- Customer statistics and relationships

### **Orders**  
- Order processing and status management
- Customer relationship tracking
- Order analytics and reporting

### **Tasks**
- Task assignment and tracking
- Priority and status management
- Customer and task type relationships

### **Task Types**
- Categorization system for tasks
- Usage statistics per task type
- Prevention of deletion when tasks exist

### **Seed Data System**
Comprehensive sample data generation:
- **10 Task Types**: Welcome, Follow-up, Email Campaign, etc.
- **15 Customers**: Realistic customer profiles
- **25 Orders**: Varied amounts and statuses  
- **40 Tasks**: Different priorities and assignments

```bash
# Seed the database
curl -X POST http://localhost:3000/demo/seed

# View comprehensive statistics
curl http://localhost:3000/demo/stats
```

## 🐳 Docker Support

The application includes full Docker support with SQL Server:

```bash
# Run with Docker Compose
docker-compose up --build

# Seed the database
curl -X POST http://localhost:3000/demo/seed
```

See `README-Docker.md` for complete Docker setup instructions.

---

**🎉 Enjoy exploring the automation module!** 

This demo provides a complete, runnable example of how the ERP automation system works, making it easy for business stakeholders and developers to understand the capabilities and integration points.