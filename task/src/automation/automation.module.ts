import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { AllEventsHandler } from './all-events.handler';
import { WorkflowExecutionService } from './services/workflow-execution.service';
import { ExpressionEvaluatorService } from './services/expression-evaluator.service';
import { WorkflowDefinitionsLoaderService } from './services/workflow-definitions-loader.service';
import { AutomationDiscoveryService } from './services/automation-discovery.service';

// Import commands to trigger registration
import './commands/create-welcome-task.command';
import './commands/send-email.command';

// Import queries to trigger registration  
import './queries/get-customer.query';
import './queries/get-order.query';

const EventHandlers = [AllEventsHandler];

const Services = [
  WorkflowExecutionService,
  ExpressionEvaluatorService,
  WorkflowDefinitionsLoaderService,
  AutomationDiscoveryService,
];

@Module({
  imports: [CqrsModule],
  providers: [...Services, ...EventHandlers],
  exports: [...Services],
})
export class AutomationModule {}