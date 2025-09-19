"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerRegisteredEvent = void 0;
const automation_types_1 = require("../automation.types");
const event_registry_1 = require("./event-registry");
class CustomerRegisteredEvent {
    constructor(customerId, email, userId) {
        this.customerId = customerId;
        this.email = email;
        this.userId = userId;
        this.name = automation_types_1.EventNames.CustomerRegistered;
    }
}
exports.CustomerRegisteredEvent = CustomerRegisteredEvent;
(0, event_registry_1.registerEvent)(CustomerRegisteredEvent);
//# sourceMappingURL=customer-registered.event.js.map