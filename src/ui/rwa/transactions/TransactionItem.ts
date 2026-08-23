import { BaseComponentAI } from '../../base';

/**
 * Карточка транзакции из списка «Mine».
 * Имеет динамический data-ai вида `transactionItem-<id>` и содержит описание транзакции
 * и сумму со знаком (например, `Ivan Petrov requested Ted Parisian ... +$500.00`).
 * Создаётся на один шаг с конкретным data-ai карточки, полученным из списка.
 */
class TransactionItem extends BaseComponentAI {}

export default TransactionItem;
