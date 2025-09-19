"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AUTOMATION_QUERY_METADATA = exports.AUTOMATION_COMMAND_METADATA = exports.StrategyNames = exports.EventNames = void 0;
var EventNames;
(function (EventNames) {
    EventNames["OrderCreated"] = "OrderCreated";
    EventNames["CustomerRegistered"] = "CustomerRegistered";
    EventNames["PaymentReceived"] = "PaymentReceived";
})(EventNames || (exports.EventNames = EventNames = {}));
var StrategyNames;
(function (StrategyNames) {
    StrategyNames["CreateWelcomeTask"] = "CreateWelcomeTask";
    StrategyNames["SendConfirmationEmail"] = "SendConfirmationEmail";
})(StrategyNames || (exports.StrategyNames = StrategyNames = {}));
exports.AUTOMATION_COMMAND_METADATA = Symbol('AUTOMATION_COMMAND_METADATA');
exports.AUTOMATION_QUERY_METADATA = Symbol('AUTOMATION_QUERY_METADATA');
//# sourceMappingURL=automation.types.js.map