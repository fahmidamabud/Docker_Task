import { DomainEvent } from '../automation.types';

// Registry for all events
const eventRegistry = new Set<new (...args: any[]) => DomainEvent>();

/**
 * Register an event class in the global registry
 */
export function registerEvent(eventClass: new (...args: any[]) => DomainEvent): void {
  eventRegistry.add(eventClass);
}

/**
 * Get all registered event classes
 */
export function getAllRegisteredEvents(): Array<new (...args: any[]) => DomainEvent> {
  return Array.from(eventRegistry);
}

/**
 * Get registered event count for monitoring
 */
export function getRegisteredEventCount(): number {
  return eventRegistry.size;
}


