"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderCreatedEvent = void 0;
const automation_types_1 = require("../automation.types");
class OrderCreatedEvent {
    constructor(orderId, customerId, amount, status = 'pending') {
        this.orderId = orderId;
        this.customerId = customerId;
        this.amount = amount;
        this.status = status;
        this.name = automation_types_1.EventNames.OrderCreated;
    }
}
exports.OrderCreatedEvent = OrderCreatedEvent;
//# sourceMappingURL=order-created.event.js.map