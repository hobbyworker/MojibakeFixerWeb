// The facts a translation of the explanations keeps as English writes them: numbers, codes, results, standards. The prose
// around them is the translator's.

/** A word that carries a fact: an ASCII run with a digit, or a sign code is written with. */
const FACT = /[0-9=%\\&;<>+/_`~^|$#@*{}[\]]/;

/**
 * The words of `text` a translation must keep as they are: numbers, codes, results, standards. The prose's punctuation
 * around them is not part of them, and "3-byte" keeps only its number — the rest is English.
 */
export function factsOf(text: string): string[] {
    const facts: string[] = [];
    // A placeholder is checked as a placeholder; the words around it are the language's ("{width}-bit").
    for (const run of text.replace(/\{\w+\}[\w-]*/g, " ").match(/[!-~]+/g) ?? []) {
        let word = run.replace(/^[("'.,:!?]+/, "").replace(/[)"'.,:!?]+$/, "");
        // A semicolon that ends a word ends an English clause — but for an entity's (&lt;).
        if (!/&#?\w+;$/.test(word)) word = word.replace(/;$/, "").replace(/[)"'.,:!?]+$/, "");
        const numbered = /^(\d+(?:\.\d+)?)-[A-Za-z][A-Za-z-]*$/.exec(word);
        if (numbered) word = numbered[1]!;
        if (word !== "" && FACT.test(word)) facts.push(word);
    }
    return facts;
}

/** Whether `text` keeps `fact` — a decimal may be written with a comma. */
export const keeps = (text: string, fact: string) =>
    text.includes(fact) || text.includes(fact.replace(/(\d)\.(\d)/g, "$1,$2"));
