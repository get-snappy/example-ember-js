import { module, test } from 'qunit';
import { visit } from '@ember/test-helpers';
import { setupApplicationTest } from 'ember-qunit';
import { snap } from '@get-snappy/snappy-ember-client';

module('Acceptance | checkout', function (hooks) {
  setupApplicationTest(hooks);

  test('checkout page', async function (assert) {
    await visit('/checkout');
    assert.strictEqual(document.querySelector('#ember-testing h1').textContent, 'Checkout');
    await snap(assert);
  });

  test('checkout on a phone', async function (assert) {
    await visit('/checkout');
    assert.ok(document.querySelector('#ember-testing .pay'));
    await snap('checkout phone', {
      dimensions: [{ width: 375, height: 1024 }],
      scope: '.page',
    });
  });
});
