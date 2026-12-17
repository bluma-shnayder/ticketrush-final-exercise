const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });
test('members get 20% off the ticket price (2 tickets = 584)', function () { assertEq(calcTotal(2, true), 584); });
test('service fee is not discounted for members', function () { assertEq(calcTotal(1, true), 292); });
test('members may buy up to 6', function () { assertEq(maxTickets(true), 6); });
test('member order above quota is rejected', function () { assertEq(calcTotal(7, true), null); });
test('member may order 6 tickets', function () { assertEq(calcTotal(6, true), 1752); });
test('zero tickets is rejected', function () { assertEq(calcTotal(0, false), null); });
test('regular order above 8 is rejected', function () { assertEq(calcTotal(9, false), null); });
