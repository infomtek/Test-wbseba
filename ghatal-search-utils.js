(function (root, factory) {
    const utils = factory();
    if (typeof module === 'object' && module.exports) {
        module.exports = utils;
    } else {
        root.GhatalSearchUtils = utils;
    }
})(globalThis, function () {
    function normalizeText(value) {
        return String(value ?? '')
            .toLocaleLowerCase('bn')
            .replace(/[\u200b-\u200d\uFEFF]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function normalizeSearchPhrase(value) {
        return normalizeText(value)
            .replace(/[()]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function getSearchVariants(value) {
        const text = String(value ?? '');
        const withoutParenthetical = text.replace(/\([^)]*\)/g, ' ');
        return [...new Set([
            normalizeSearchPhrase(text),
            normalizeSearchPhrase(withoutParenthetical)
        ])].filter(Boolean);
    }

    function matchesText(query, values) {
        const normalizedQuery = normalizeSearchPhrase(query);
        if (!normalizedQuery) return false;
        return values.some((value) =>
            getSearchVariants(value).some((variant) => variant.includes(normalizedQuery))
        );
    }

    function startsWithText(query, value) {
        const normalizedQuery = normalizeSearchPhrase(query);
        if (!normalizedQuery) return false;
        return getSearchVariants(value).some((variant) => variant.startsWith(normalizedQuery));
    }

    function normalizeSpeechTranscript(value) {
        return String(value ?? '')
            .replace(/\s+/g, ' ')
            .trim()
            .replace(/[.!?]+\s*$/u, '')
            .trim();
    }

    function getHighlightTerms(query) {
        return normalizeSearchPhrase(query).split(' ').filter(Boolean);
    }

    return {
        getHighlightTerms,
        getSearchVariants,
        matchesText,
        normalizeSearchPhrase,
        normalizeSpeechTranscript,
        normalizeText,
        startsWithText
    };
});
