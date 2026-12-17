const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });
test('members get 20% off the ticket price (2 tickets = 584)', function () { assertEq(calcTotal(2, true), 584); });
test('service fee is not discounted for members', function () { assertEq(calcTotal(1, true), 292); });
