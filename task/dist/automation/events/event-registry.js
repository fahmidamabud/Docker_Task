"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerEvent = registerEvent;
exports.getAllRegisteredEvents = getAllRegisteredEvents;
exports.getRegisteredEventCount = getRegisteredEventCount;
const eventRegistry = new Set();
function registerEvent(eventClass) {
    eventRegistry.add(eventClass);
}
function getAllRegisteredEvents() {
    return Array.from(eventRegistry);
}
function getRegisteredEventCount() {
    return eventRegistry.size;
}
//# sourceMappingURL=event-registry.js.map