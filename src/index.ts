import { LoggerObserver } from './observers/LoggerObserver';
import { AnalyticsObserver } from './observers/AnalyticsObserver';
import { RetryDecorator } from './decorators/RetryDecorator';
import { FormatDecorator } from './decorators/FormatDecorator';
import { UserRegistrationWorkflow } from './workflows/UserRegistrationWorkflow';
import { OrderConfirmationWorkflow } from './workflows/OrderConfirmationWorkflow';

async function main() {
  // Observers
  const loggerObserver = new LoggerObserver();
  const analyticsObserver = new AnalyticsObserver();

  // User Registration Workflow
  const userRegWorkflow = new UserRegistrationWorkflow();
  userRegWorkflow.attachObserver(loggerObserver);
  userRegWorkflow.attachObserver(analyticsObserver);

  // Decorate notification with retry and formatting
  const userData = { email: 'user@example.com', username: 'Alice' };
  await userRegWorkflow.execute(userData);

  // Order Confirmation Workflow
  const orderWorkflow = new OrderConfirmationWorkflow();
  orderWorkflow.attachObserver(loggerObserver);
  orderWorkflow.attachObserver(analyticsObserver);
  const orderData = { email: 'user@example.com', phone: '+1234567890', orderId: 'A1001' };
  await orderWorkflow.execute(orderData);

}

main();
