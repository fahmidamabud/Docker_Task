import { DomainEvent } from '../automation.types';
export declare function registerEvent(eventClass: new (...args: any[]) => DomainEvent): void;
export declare function getAllRegisteredEvents(): Array<new (...args: any[]) => DomainEvent>;
export declare function getRegisteredEventCount(): number;
