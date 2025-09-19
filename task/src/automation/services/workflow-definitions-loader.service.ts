import { Injectable, Logger } from '@nestjs/common';
import { readFileSync } from 'fs';
import { join } from 'path';
import { WorkflowDefinition } from '../automation.types';

export interface WorkflowDefinitionsFile {
  workflows: WorkflowDefinition[];
}

@Injectable()
export class WorkflowDefinitionsLoaderService {
  private readonly logger = new Logger(WorkflowDefinitionsLoaderService.name);
  private workflowDefinitions: WorkflowDefinitionsFile | null = null;

  constructor() {
    this.loadWorkflowDefinitions();
  }

  getWorkflowDefinitions(): WorkflowDefinitionsFile {
    if (!this.workflowDefinitions) {
      this.loadWorkflowDefinitions();
    }
    return this.workflowDefinitions!;
  }

  getActiveWorkflows(): WorkflowDefinition[] {
    const definitions = this.getWorkflowDefinitions();
    return definitions.workflows.filter((workflow) => workflow.active);
  }

  getWorkflowsForEventType(eventType: string): WorkflowDefinition[] {
    const workflows = this.getActiveWorkflows();
    return workflows.filter((workflow) => {
      const startNode = workflow.nodes.find((node) => node.type === 'domainEvent');
      if (!startNode) return false;

      const nodeEventType = startNode.parameters?.event_type;
      return nodeEventType === eventType;
    });
  }

  private loadWorkflowDefinitions(): void {
    try {
      const definitionsPath = join(__dirname, '..', 'workflow-definitions.json');
      const fileContent = readFileSync(definitionsPath, 'utf-8');
      this.workflowDefinitions = JSON.parse(fileContent) as WorkflowDefinitionsFile;

      this.logger.log(`Loaded ${this.workflowDefinitions.workflows.length} workflow definitions`);
    } catch (error) {
      this.logger.error('Failed to load workflow definitions', error);
      // Fallback to empty definitions
      this.workflowDefinitions = { workflows: [] };
    }
  }

  reloadWorkflowDefinitions(): void {
    this.logger.log('Reloading workflow definitions');
    this.workflowDefinitions = null;
    this.loadWorkflowDefinitions();
  }
}