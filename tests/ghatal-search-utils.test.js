const assert = require('node:assert/strict');
const test = require('node:test');
const GhatalSearchUtils = require('../ghatal-search-utils');

test('matches full names with parenthetical qualifiers included or omitted', () => {
    const name = 'Rinku (Doloi) Mandi';

    assert.equal(GhatalSearchUtils.matchesText('Rinku Doloi', [name]), true);
    assert.equal(GhatalSearchUtils.matchesText('Rinku Mandi', [name]), true);
    assert.equal(GhatalSearchUtils.startsWithText('Rinku Doloi', name), true);
});

test('does not ignore non-parenthetical name parts', () => {
    assert.equal(GhatalSearchUtils.matchesText('Rinku Mandi', ['Rinku Doloi Mandi']), false);
    assert.equal(GhatalSearchUtils.matchesText('A. Maya', ['A. Maya']), true);
    assert.equal(GhatalSearchUtils.matchesText('A Maya', ['A. Maya']), false);
});

test('removes only final speech punctuation and preserves punctuation within names', () => {
    assert.equal(GhatalSearchUtils.normalizeSpeechTranscript('Maya.'), 'Maya');
    assert.equal(GhatalSearchUtils.normalizeSpeechTranscript('Rinku.'), 'Rinku');
    assert.equal(GhatalSearchUtils.normalizeSpeechTranscript('A. Maya!'), 'A. Maya');
});

test('produces separate highlight terms for name variants', () => {
    assert.deepEqual(GhatalSearchUtils.getHighlightTerms('Rinku Mandi'), ['rinku', 'mandi']);
});
