import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tarif } from '../src/tarif.js';

test('le changement de tranche se fait à 1001 g', () => {
    assert.equal(tarif('local', 1000), 1000);
    assert.equal(tarif('local', 1001), 1500);
});

test('interville applique sa propre grille', () => {
    assert.equal(tarif('interville', 1), 2000);
    assert.equal(tarif('interville', 5000), 3000);
});

test('les entrées invalides sont refusées', () => {
    assert.throws(() => tarif('autre', 500), RangeError);
    for (const poids of [0, 5001, 2.5, '500']) {
        assert.throws(() => tarif('local', poids), RangeError);
    }
});