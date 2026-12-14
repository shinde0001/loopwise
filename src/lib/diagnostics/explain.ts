import type { Diagnostic, RunResult } from "@/lib/runner/types";

export interface Explanation {
  title: string;
  why: string;
  fix: string;
  line?: number;
  /** Stable id, used later to notice mistakes that keep coming back. */
  mistake: string;
  severity: "error" | "warning";
  original?: string;
}

type Rule = [RegExp, (m: RegExpMatchArray) => Omit<Explanation, "line" | "severity" | "original">];
const q = "[‘’'`\"]";

const compileRules: Rule[] = [
  [/^([\w./]+\.h|\w+): No such file or directory/, (m) => ({
    mistake: "missing-header", title: `There is no file called ${m[1]}`,
    why: "An #include line asks for a file by its exact name. One wrong letter is enough to miss it.",
    fix: m[1].includes("std") || m[1].includes("sti") ? "Check the spelling. The file for printf is called stdio.h, short for standard input and output." : "Check the spelling of the file name.",
  })],
  [/^expected .=., .,., .;., .asm/, () => ({
    mistake: "declaration-form", title: "Something is wrong right after the name",
    why: "After a type, C wants exactly one name, and then = or ; to go on. A space or a minus inside the name breaks it, and so does a missing ; after the name.",
    fix: "Write the name as one word, such as card_number, and check that the line ends with ;.",
  })],
  [/^invalid suffix .* on (integer|floating) constant/, () => ({
    mistake: "bad-name", title: "A name must not begin with a digit",
    why: "C saw a digit first, so it started to read a number. Then letters came.",
    fix: "Begin the name with a letter: cards2 instead of 2cards.",
  })],
  [new RegExp(`^expected identifier or ${q}\\(${q} before ${q}\\w+${q}`), (m) => ({
    mistake: "bad-name", title: "This word cannot be used as a name",
    why: `${m[0].match(/(\w+).$/)![1]} already has a fixed meaning in C, so it cannot be the name of something else.`,
    fix: "Choose another name, or make it longer.",
  })],
  [/^expected identifier or .* before numeric constant/, () => ({
    mistake: "number-form", title: "C cannot read this number or name",
    why: "Inside a number, C allows no commas and no spaces: 1000 and not 1,000. For decimals it wants a point: 19.99.",
    fix: "Write the number with digits and at most one point. A name must begin with a letter.",
  })],
  [/^lvalue required as left operand of assignment/, () => ({
    mistake: "assign-direction", title: "The left side of = must be a place in memory",
    why: "= takes the value on the right and stores it on the left. A number is not a place, so nothing can be stored in it.",
    fix: "Put the variable on the left and the value on the right: balance = 240;",
  })],
  [/^lvalue required as (increment|decrement) operand/, (m) => ({
    mistake: "increment-needs-place", title: `${m[1] === "increment" ? "++" : "--"} needs a variable`,
    why: "It reads a place in memory, changes the value by 1 and stores it there again. A number or a result is not a place.",
    fix: "Use it with the name of a variable, such as count++. For everything else, write + 1 or - 1.",
  })],
  [/^invalid operands to binary % \(have .*(?:double|float)/, () => ({
    mistake: "modulo-needs-int", title: "% works only with whole numbers",
    why: "% gives what is left after a whole-number division. At least one of the two values here has a decimal point.",
    fix: "Use whole-number types on both sides, for example cents in an int.",
  })],
  [new RegExp(`^operation on ${q}(\\w+)${q} may be undefined`), (m) => ({
    mistake: "changed-twice", title: `"${m[1]}" is changed and used in one statement, without a fixed order`,
    why: "C does not say which of the two happens first. This is undefined behaviour, so the result cannot be trusted.",
    fix: `Write two statements: one that changes "${m[1]}", and one that uses it.`,
  })],
  [new RegExp(`^(?:redefinition|redeclaration) of ${q}(\\w+)${q}`), (m) => ({
    mistake: "declared-twice", title: `"${m[1]}" was already created`,
    why: "A type in front of a name creates a new variable. Two variables with one name in the same block are not allowed.",
    fix: `To change the value, leave out the type: ${m[1]} = ...;`,
  })],
  [new RegExp(`^assignment of read-only variable ${q}(\\w+)${q}|^(?:increment|decrement) of read-only variable ${q}(\\w+)${q}`), (m) => ({
    mistake: "const-changed", title: `"${m[1] ?? m[2]}" is const and must not change`,
    why: "const is a promise: this value stays the same for the whole program. The compiler stops everyone who breaks the promise.",
    fix: "Change the value where it is declared. If it really has to change while the program runs, remove const.",
  })],
  [/^initialization of .char. from .char \*|^assignment to .char. from .char \*/, () => ({
    mistake: "char-quotes", title: "One character needs single quotes",
    why: "\"A\" in double quotes is a text. 'A' in single quotes is one character, and only that fits into a char.",
    fix: "Change the double quotes to single quotes: 'A'.",
  })],
  [/^multi-character character constant/, () => ({
    mistake: "char-quotes", title: "There is more than one character in single quotes",
    why: "A char holds exactly one character.", fix: "Keep one character, or use double quotes if you want to print a text.",
  })],
  [/^(?:unsigned conversion|overflow in conversion|conversion) from .* changes value from/, () => ({
    mistake: "overflow", title: "The value does not fit into this type",
    why: "Every type has a largest and a smallest value. What does not fit is changed without asking.",
    fix: "Use a larger type.",
  })],
  [/^expected .;. before .\{. token/, () => ({
    mistake: "else-condition", title: "C did not expect a { here",
    why: "After if (...) and after else, a block { } may follow. But else itself never has a test in parentheses, because it stands for everything that is left.",
    fix: "To ask another question, write else if (...). To catch the rest, write only else.",
  })],
  [/^expected .*;.* (before|at end)/, () => ({
    mistake: "missing-semicolon", title: "A semicolon is missing",
    why: "In C and C++, a semicolon ends a statement, like a full stop ends a sentence. Without it, the compiler thinks the statement continues on the next line.",
    fix: "Add ; at the end of this line.",
  })],
  [/^expected declaration or statement at end of input/, () => ({
    mistake: "unbalanced-braces", title: "A closing brace } is missing",
    why: "Every { needs a matching }. The file ended while a block was still open.",
    fix: "Count your { and }. Good indentation makes the missing one easy to spot.",
  })],
  [new RegExp(`^expected ${q}\\)`), () => ({
    mistake: "unbalanced-parentheses", title: "A closing parenthesis ) is missing",
    why: "Every ( needs a matching ).", fix: "Check the parentheses on this line, from the inside out.",
  })],
  [new RegExp(`${q}(\\w+)${q} undeclared|${q}(\\w+)${q} was not declared`), (m) => ({
    mistake: "undeclared-name", title: `The compiler does not know "${m[1] ?? m[2]}"`,
    why: "A name must be declared before it is used, and it only exists inside the { } block where it was declared. Upper and lower case are different names.",
    fix: `Check the spelling of "${m[1] ?? m[2]}", and check that it is declared above this line and not inside a block that has already ended.`,
  })],
  [new RegExp(`implicit declaration of function ${q}(\\w+)${q}`), (m) => ({
    mistake: "unknown-function", title: `The compiler has not met the function "${m[1]}" yet`,
    why: "Functions must be announced before they are called. Library functions are announced by #include lines, such as <stdio.h> for printf and scanf.",
    fix: `Check the spelling of "${m[1]}" and add the #include it needs.`,
  })],
  [new RegExp(`undefined reference to ${q}main`), () => ({
    mistake: "no-main", title: "There is no main function",
    why: "Every program starts at main. The linker looked for it and did not find it.",
    fix: "Add int main(void) { ... } and check that main is spelled correctly.",
  })],
  [new RegExp(`undefined reference to ${q}([^'’]+)`), (m) => ({
    mistake: "missing-definition", title: `"${m[1]}" is used but never written`,
    why: "The compiler saw a call to this function, but the linker could not find its body.",
    fix: "Write the function, or fix its spelling so both places match.",
  })],
  [/format .*expects argument of type .*(int \*|float \*|double \*|char \*).*but argument \d+ has type .*(int|double|float|char)’?$/, () => ({
    mistake: "scanf-missing-ampersand", title: "The value and the format code do not match",
    why: "scanf needs to know where to store the value, so it needs the variable's address, written with &.",
    fix: "For scanf, write &name instead of name. For printf, check that the % code matches the variable's type.",
  })],
  [/^format .*expects a matching/, () => ({
    mistake: "missing-value", title: "There are more seats in the text than values after it",
    why: "Every % code in the text takes one value from the list after the text. For this one, there is no value left.",
    fix: "Count the % codes and the values. If you only want to show a percent sign, write %%.",
  })],
  [/^too many arguments for format/, () => ({
    mistake: "extra-value", title: "There are more values than seats in the text",
    why: "A value appears only where a % code keeps a seat free for it. One of your values has no seat and is never used.",
    fix: "Add the missing % code to the text, or remove the value.",
  })],
  [/^(unknown conversion type character|spurious trailing .*%)/, () => ({
    mistake: "single-percent", title: "This % does not begin a seat that C knows",
    why: "In the text of printf and scanf, % always begins a code such as %d. Here, something else follows it.",
    fix: "To show a percent sign, write it twice: %%. If you meant a seat, check the letter after the %.",
  })],
  [/^format .*expects/, () => ({
    mistake: "wrong-format", title: "The % code does not match the value",
    why: "printf trusts the % code completely. If the code says integer and you pass a decimal number, the output is meaningless.",
    fix: "Use %d for int, %f for double, %c for char and %s for text. In scanf, use %lf for double.",
  })],
  [/suggest parentheses around assignment used as truth value/, () => ({
    mistake: "assign-in-condition", title: "You used = where you probably meant ==",
    why: "One = stores a value. Two == compare values. Inside a condition, = changes the variable and the result is often always true.",
    fix: "Change = to == in the condition.",
  })],
  [/^(break|continue) statement not within/, (m) => ({
    mistake: "break-outside-loop", title: `There is no loop around this ${m[1]}`,
    why: `${m[1] === "break" ? "break leaves a loop or a switch" : "continue goes on with the next round of a loop"}. An if alone is not enough. Often a loop was closed too early, by a } or by a ; after its parentheses.`,
    fix: "Check which { } this line stands in. If you did not want a loop here, use else for the other case.",
  })],
  [/^this .(if|for|while). clause does not guard|suggest braces around empty body|empty body/i, () => ({
    mistake: "stray-semicolon-or-braces", title: "This line controls less code than it seems to",
    why: "Without { }, only the next single statement belongs to the if or loop. A ; straight after the ) counts as an empty statement.",
    fix: "Remove any ; after the ) and put { } around the code that belongs together.",
  })],
  [new RegExp(`${q}(\\w+)${q} (is|may be) used uninitialized`), (m) => ({
    mistake: "uninitialized", title: `"${m[1]}" is used before it has a value`,
    why: "A new variable contains whatever was left in that memory. Using it gives unpredictable results.",
    fix: `Give "${m[1]}" a starting value when you declare it.`,
  })],
  [new RegExp(`unused variable ${q}(\\w+)`), (m) => ({
    mistake: "unused-variable", title: `"${m[1]}" is never used`,
    why: "This is allowed, but it often means a spelling mistake or an unfinished idea.",
    fix: "Use it or remove it.",
  })],
  [/statement has no effect|value computed is not used/, () => ({
    mistake: "no-effect", title: "This statement does nothing",
    why: "It calculates something and then throws the result away.",
    fix: "Did you mean to store the result with = ? For example, i + 1 changes nothing, but i = i + 1 does.",
  })],
  [/^stray/, () => ({
    mistake: "stray-character", title: "There is a character the compiler cannot read",
    why: "This often happens when code is copied from a document, which turns \" into curly quotes.",
    fix: "Delete the quotes or symbols on this line and type them again.",
  })],
  [/^missing terminating/, () => ({
    mistake: "unclosed-quote", title: "A quote is never closed",
    why: "Text must start and end with a double quote on the same line.", fix: "Add the missing quote.",
  })],
  [/comparison of integer expressions of different signedness/, () => ({
    mistake: "signed-unsigned", title: "You are comparing a signed number with an unsigned one",
    why: "The signed value is converted to unsigned first, so a negative number can suddenly become huge.",
    fix: "Use the same type on both sides.",
  })],
  [/integer overflow/, () => ({
    mistake: "overflow", title: "The result is too big for an int",
    why: "An int has a largest value (usually 2147483647). Going past it is an error in C.",
    fix: "Use a larger type, such as long long.",
  })],
  [/division by zero/, () => ({
    mistake: "divide-by-zero", title: "This divides by zero",
    why: "Dividing an integer by zero has no answer, and the program will crash.",
    fix: "Check that the number is not 0 before dividing.",
  })],
  [/control reaches end of non-void function/, () => ({
    mistake: "missing-return", title: "The function can end without returning a value",
    why: "It promised to return a value, but one path through it has no return.",
    fix: "Make sure every path reaches a return.",
  })],
  /* Decisions */
  [/^comparisons like .* do not have their mathematical meaning/, () => ({
    mistake: "chained-comparison", title: "Two comparisons in a row do not work as in mathematics",
    why: "C answers the first comparison with 0 or 1, and then compares this 0 or 1 with the last number.",
    fix: "Ask two separate questions and join them with &&: a < b && b < c.",
  })],
  [/^comparison of constant .* with boolean expression is always/, () => ({
    mistake: "constant-comparison", title: "This comparison gives the same answer every time",
    why: "One side is already the answer of another question, so it can only be 0 or 1.",
    fix: "Compare the value itself, not the answer of another question. Parentheses may be missing.",
  })],
  [/^expected expression before .[<>]=?. token/, () => ({
    mistake: "comparison-form", title: "C cannot read this comparison",
    why: "Before < and > there must be a value. The signs => and =< do not exist, and after && or || the value must be written again.",
    fix: "Write >= or <=, with the = at the end. Write a > 1 && a < 10, not a > 1 && < 10.",
  })],
  [/^comparison between pointer and integer/, () => ({
    mistake: "char-quotes", title: "One character needs single quotes",
    why: "\"y\" in double quotes is a text. 'y' in single quotes is one character, and only that can be compared with a char.",
    fix: "Change the double quotes to single quotes: 'y'.",
  })],
  [/^suggest explicit braces to avoid ambiguous/, () => ({
    mistake: "dangling-else", title: "It is not clear which if this else belongs to",
    why: "C does not look at the spaces. An else belongs to the nearest if above it that has no else yet.",
    fix: "Put { } around the block of every if.",
  })],
  [/^.else. without a previous .if./, () => ({
    mistake: "else-alone", title: "This else has no if",
    why: "An else must follow directly after the block of its if. A ; after the test, or another order in between, has already ended the if.",
    fix: "Remove the ; after the test, and put { } around everything that belongs to the if.",
  })],
  [/^suggest parentheses around comparison in operand of .[&|]./, () => ({
    mistake: "bitwise-and", title: "One & or | is not the same as two",
    why: "A single & or | works on the switches of two numbers. It does not mean \"and\" or \"or\", and it always calculates both sides.",
    fix: "Write && for \"and\", and || for \"or\".",
  })],
  [/^suggest parentheses around .&&. within/, () => ({
    mistake: "and-or-mixed", title: "&& and || stand together without parentheses",
    why: "C joins && first, and || after it. That may not be the order you had in mind.",
    fix: "Put parentheses around the part that belongs together.",
  })],
  [/^logical not is only applied to the left hand side/, () => ({
    mistake: "not-precedence", title: "The ! belongs only to the first value",
    why: "!a == b first turns a into 0 or 1, and then compares that with b.",
    fix: "Write !(a == b), or simply a != b.",
  })],
  [/^this statement may fall through/, () => ({
    mistake: "missing-break", title: "The program runs on into the next case",
    why: "A case is only a place to jump to. Without break, the program goes on with the orders of the next case.",
    fix: "End the case with break; If you want it to run on, write the comment // fall through before the next case.",
  })],
  [/^case label does not reduce to an integer constant/, () => ({
    mistake: "case-constant", title: "After case, C wants a fixed whole number",
    why: "The compiler must know the value before the program starts. A variable does not work here, not even a const one, and neither does a number with decimals.",
    fix: "Write a number, a character such as 'y', or a name made with #define. For anything else, use if.",
  })],
  [/^duplicate case value/, () => ({
    mistake: "case-twice", title: "This case already exists",
    why: "Every value may stand after case only once in a switch. Otherwise it would not be clear where to jump.",
    fix: "Remove one of them, or correct its value.",
  })],
  [/^switch quantity not an integer/, () => ({
    mistake: "switch-type", title: "switch works only with whole numbers",
    why: "An int or a char can be compared exactly with a list of fixed values. A number with decimals cannot be used here.",
    fix: "Use if and else if for this value.",
  })],
  [/^expected .:. or/, () => ({
    mistake: "case-colon", title: "After case and its value comes a colon",
    why: "case 1: only marks a place in the program. It is not an order, so it does not end with a semicolon.",
    fix: "Write case 1: with a colon. Every value needs its own case.",
  })],
  [/^label .* defined but not used/, () => ({
    mistake: "label-typo", title: "C does not know this word before the colon",
    why: "Inside a switch, only case and default have a meaning. With any other word, C sees only a name for a place in the program.",
    fix: "Check the spelling of default or case.",
  })],
  [/^expected .:. before/, () => ({
    mistake: "ternary-form", title: "The short if needs a colon and a second value",
    why: "It always has three parts: question ? value for yes : value for no.",
    fix: "Add : and the value for the other case.",
  })],
];

export function explainDiagnostic(d: Diagnostic): Explanation | null {
  if (d.severity === "note") return null;
  for (const [pattern, make] of compileRules) {
    const m = d.message.match(pattern);
    if (m) return { ...make(m), line: d.line, severity: d.severity, original: d.message };
  }
  return {
    mistake: "other", line: d.line, severity: d.severity, original: d.message,
    title: d.severity === "error" ? "The compiler could not understand this line" : "The compiler noticed something unusual",
    why: `It says: ${d.message}`,
    fix: "Compare this line with a working example, and check the line above it too.",
  };
}

const pythonRules: [RegExp, Omit<Explanation, "line" | "severity" | "original">][] = [
  [/ZeroDivisionError/, { mistake: "divide-by-zero", title: "The program divided by zero", why: "Dividing by zero has no answer.", fix: "Check that the number is not 0 before dividing." }],
  [/NameError/, { mistake: "undeclared-name", title: "Python does not know this name", why: "A name exists only after a value has been given to it. Upper and lower case are different.", fix: "Check the spelling, and check that the value is set before this line." }],
  [/IndentationError|TabError/, { mistake: "indentation", title: "The spaces at the start of a line are wrong", why: "Python uses indentation to know which lines belong together.", fix: "Use 4 spaces for each level, and line up code in the same block." }],
  [/SyntaxError/, { mistake: "syntax", title: "Python could not read this line", why: "Something is missing or out of place, often a colon, quote or parenthesis.", fix: "Check this line and the line above it." }],
  [/IndexError/, { mistake: "out-of-bounds", title: "You asked for a position that does not exist", why: "A list with 3 items has positions 0, 1 and 2.", fix: "Keep the position below len(the_list)." }],
  [/KeyError/, { mistake: "missing-key", title: "The dictionary has no such key", why: "Square brackets only work for keys that exist.", fix: "Check with `in`, or use .get(key)." }],
  [/TypeError/, { mistake: "wrong-type", title: "Two kinds of values do not fit together", why: "For example, text and numbers cannot be added.", fix: "Convert one of them with int(...) or str(...)." }],
  [/ValueError/, { mistake: "bad-value", title: "The value has the right type but makes no sense here", why: "For example, int(\"abc\") cannot become a number.", fix: "Look at the input the program really received." }],
  [/EOFError/, { mistake: "no-input", title: "The program asked for input, but there was none left", why: "input() needs a line to read.", fix: "Type the input in the Input box before you run." }],
];

/** Everything worth telling the student about one run, most important first. */
export function explainRun(r: Pick<RunResult, "status" | "diagnostics" | "stderr" | "signal">): Explanation[] {
  const all = r.diagnostics.map(explainDiagnostic).filter((e): e is Explanation => e !== null);
  // A misspelled function gives a warning with a line number and a linker error
  // without one. Keep the useful one, and treat it as the error it is.
  const unknown = all.filter((e) => e.mistake === "unknown-function");
  const isEcho = (e: Explanation) => e.mistake === "missing-definition" && unknown.some((u) => e.title.startsWith(u.title.match(/"\w+"/)![0]));
  // gcc's JSON output also reports a missing quote only as a warning, before its echoes.
  const errors = all.filter((e) => !isEcho(e) && (e.severity === "error" || (r.status === "compile_error" && ["unknown-function", "unclosed-quote"].includes(e.mistake))))
    .map((e) => ({ ...e, severity: "error" as const }));
  if (r.status === "compile_error") return errors.length ? errors : all;
  const now: Explanation[] = [];
  const add = (e: Omit<Explanation, "severity">) => now.push({ ...e, severity: "error" });
  const line = Number(r.stderr.match(/at line (\d+)/)?.[1] ?? [...r.stderr.matchAll(/main\.py", line (\d+)/g)].at(-1)?.[1] ?? r.stderr.match(/(?:at line |main\.(?:c|cpp):|line )(\d+)/g)?.at(-1)?.match(/\d+/)?.[0]) || undefined;
  if (r.status === "timeout") add({
    mistake: "endless-loop", title: "The program did not stop in time",
    why: "Usually a loop's condition never becomes false, so it repeats forever.",
    fix: "Find the variable in the loop's condition. Does something inside the loop change it towards the end? Step through the code to see.",
  });
  else if (r.status === "output_limit") add({
    mistake: "endless-loop", title: "The program printed far too much",
    why: "A loop with a print inside is probably repeating forever.",
    fix: "Check what should make the loop stop, and whether that ever happens.",
  });
  else if (r.status === "memory_limit") add({
    mistake: "memory-limit", title: "The program used too much memory",
    why: "Something keeps asking for more memory, often inside a loop that does not end.",
    fix: "Check how many times the loop runs and how big each piece is.",
  });
  else if (r.status === "busy") add({
    mistake: "busy", title: "Too many programs are running right now", why: "Your code was not run.", fix: "Wait a few seconds and press Run again.",
  });
  else if (r.status === "runtime_error") {
    const python = pythonRules.find(([p]) => p.test(r.stderr));
    const original = r.stderr.trim().split("\n").at(-1);
    if (python) add({ ...python[1], line, original });
    else if (/division by zero/.test(r.stderr) || r.signal === "SIGFPE") add({ mistake: "divide-by-zero", title: "The program divided by zero", why: "Dividing an integer by zero has no answer, so the program crashes.", fix: "Check that the number is not 0 before dividing.", line, original });
    else if (/(?:overflow:|runtime error: division of) .*cannot be represented/.test(r.stderr)) add({ mistake: "overflow", title: "A number became too big for its type", why: "An int has a largest value (usually 2147483647). Going past it is an error in C, so the result cannot be trusted.", fix: "Use a larger type such as long long, or check the size first.", line, original });
    else if (/buffer-overflow|out of bounds/.test(r.stderr)) add({ mistake: "out-of-bounds", title: "The program went past the end of an array", why: "An array with 3 items has the positions 0, 1 and 2. There is no position 3.", fix: "Check the loop condition. It is often < that is needed, not <=.", line, original });
    else if (/unexpected format specifier/.test(r.stderr) && all.some((e) => e.mistake === "single-percent")) { /* The compiler's warning already explains it, with its line. */ }
    else add({ mistake: "bad-memory", title: "The program used memory that is not its own", why: "This often comes from a forgotten & in scanf, or a pointer that points nowhere.", fix: "Check the line shown, and any scanf above it.", line, original });
  }
  return [...now, ...all];
}
