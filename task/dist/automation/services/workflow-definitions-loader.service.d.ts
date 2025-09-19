import { WorkflowDefinition } from '../automation.types';
export interface WorkflowDefinitionsFile {
    workflows: WorkflowDefinition[];
}
export declare class WorkflowDefinitionsLoaderService {
    private readonly logger;
    private workflowDefinitions;
    constructor();
    getWorkflowDefinitions(): WorkflowDefinitionsFile;
    getActiveWorkflows(): WorkflowDefinition[];
    getWorkflowsForEventType(eventType: string): WorkflowDefinition[];
    private loadWorkflowDefinitions;
    reloadWorkflowDefinitions(): void;
}
