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
  // Module "Programs with many files": the runner splits one text at lines such as // file: fees.c
  [new RegExp(`^redefinition of ${q}((?:struct|union|enum) \\w+)${q}`), (m) => ({
    mistake: "type-twice", title: `"${m[1]}" is defined twice in the same file`,
    why: "The same header was probably pasted into this file twice: once directly, and once through another header. A type may be defined only once in each .c file.",
    fix: "Give the header an include guard: #ifndef, #define and #endif around all of its lines.",
  })],
  [new RegExp(`^multiple definition of ${q}([^'’]+)`), (m) => ({
    mistake: "defined-twice", title: `"${m[1]}" is defined in more than one .c file`,
    why: "Each .c file was compiled on its own, and each one was fine. Then the linker joined them and found two definitions of the same name. A whole program may have only one.",
    fix: "Keep the definition in one .c file, and only declare it in the header (with extern for a variable). If each file should have its own, make both static.",
  })],
  [/^Step through follows a program of one file only/, () => ({
    mistake: "trace-many-files", title: "Step through works for one file only",
    why: "This program is split into several files. The step-by-step view can follow only a program that is one file.",
    fix: "Press Run to build and run all the files. To watch the steps, try the same idea in a program of one file.",
  })],
  [/^The program cannot be built: (.*)/, (m) => ({
    mistake: "file-marks", title: `The files do not fit together: ${m[1]}`,
    why: "Each line // file: name.c starts a new file, and every .c file is compiled. Each name may appear only once.",
    fix: "Check the // file: lines. Give every file its own name, and keep at least one .c file.",
  })],
  // Functions
  [/^expected .=., .,., .;., .asm.* before .\{. token/, () => ({
    mistake: "prototype-semicolon", title: "A semicolon is missing above this line",
    why: "The compiler met a { while it was still reading the line before. This often happens when the announcement of a function has no ; at its end.",
    fix: "Look at the last line with code above this one. An announcement without a block ends with ;.",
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
  [/^format .*expects argument of type .char \*., but argument \d+ has type .char \(\*\)/, () => ({
    mistake: "array-ampersand", title: "The name of a text needs no & here",
    why: "The name of an array already stands for the address of its first place. With &, you hand over the address of the whole array, and that has another type.",
    fix: "Write the name alone: scanf(\"%19s\", name);",
  })],
  [/^format .*expects argument of type .(?:unsigned |long |long long )?(?:int|double|long)., but argument \d+ has type .(?:const )?\w+ \*.$/, () => ({
    mistake: "address-as-value", title: "This is an address, not a value",
    why: "The % code expects a number, but after the text stands the address of a place in memory.",
    fix: "For a pointer p, write *p to get the value in the place. For an array, choose one position, such as boxes[0]. For a text, use %s.",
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
  // Functions
  [new RegExp(`^conflicting types for ${q}(\\w+)${q}`), (m) => ({
    mistake: "conflicting-types", title: `"${m[1]}" is described in two different ways`,
    why: "Somewhere above, the compiler already learned which types this function takes and gives back. This line says something else.",
    fix: "Compare the first line of the function with its announcement, type by type. If there is no announcement, the compiler guessed at the first call, so announce the function above it.",
  })],
  [new RegExp(`^too (few|many) arguments to function ${q}(\\w+)${q}`), (m) => ({
    mistake: "argument-count", title: `"${m[2]}" was called with too ${m[1]} values`,
    why: "A call must hand over exactly one value for each parameter of the function.",
    fix: `Look at the first line of "${m[2]}" and count its parameters. Then compare with the call.`,
  })],
  [/^void value not ignored as it ought to be/, () => ({
    mistake: "void-as-value", title: "This function gives nothing back, but its result is used",
    why: "void in front of the name means: there is no return value. So there is nothing to store, to print or to calculate with.",
    fix: "Call it on a line of its own. Or change the function, so that it returns a value with a type such as int.",
  })],
  [/^.return. with a value, in function returning void/, () => ({
    mistake: "return-mismatch", title: "A void function cannot return a value",
    why: "The first line of the function says void, so nobody expects a value from it.",
    fix: "Write the type of the value in place of void, or write return; without a value.",
  })],
  [/^.return. with no value, in function returning non-void/, () => ({
    mistake: "return-mismatch", title: "This return has no value",
    why: "The first line of the function promises a value. If the caller uses the missing value, the result cannot be trusted.",
    fix: "Write the value behind return. If there is nothing to give back, the type of the function must be void.",
  })],
  [new RegExp(`^expected identifier or ${q}\\(${q} before ${q}\\{`), () => ({
    mistake: "header-semicolon", title: "This block has no function that it belongs to",
    why: "Most often, there is a ; at the end of the line above. It ends the line, so the { stands alone.",
    fix: "Remove the ; between the first line of the function and its {. If there is none, count the braces above.",
  })],
  [new RegExp(`^${q}(\\w+)${q} redeclared as different kind of symbol`), (m) => ({
    mistake: "declared-twice", title: `"${m[1]}" already has another meaning here`,
    why: "A parameter is already a variable of the function. You cannot create a second one with the same name directly in its body.",
    fix: `Use the parameter "${m[1]}" as it is, or choose another name for the new variable.`,
  })],
  [/^expected expression before .(?:int|double|char|float|long|void|const). ?(?:$|token)?/, () => ({
    mistake: "type-in-call", title: "There is a type where C wants a value",
    why: "Types belong into the place where something is created. In a call, you only hand over values.",
    fix: "Leave out the type: twice(x) and not twice(int x).",
  })],
  [/^statement with no effect/, () => ({
    mistake: "no-effect", title: "This statement does nothing",
    why: "It works out a value and throws it away. The name of a function without ( ) also does nothing: the function does not run.",
    fix: "To store a value, use =. To run a function, write ( ) after its name.",
  })],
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
    fix: "If you meant \"and\" or \"or\", write && or ||. If you meant to look at bits, put parentheses around the bit operation, as in (status & 4) == 0, because == is stronger than & and |.",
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
  /* Text and addresses */
  [/^assignment to expression with array type/, () => ({
    mistake: "array-assign", title: "An array cannot be filled with =",
    why: "= works for an array only in the line that creates it. After that, its values can only be changed place by place.",
    fix: "For a text, use snprintf(name, sizeof name, \"%s\", other); For numbers, copy them one by one in a loop.",
  })],
  [/^initializer-string for array of .char. is too long/, () => ({
    mistake: "text-no-room", title: "This text is longer than the array",
    why: "The array has fewer places than the text has letters, so the rest is thrown away. There is also no place left for the end mark.",
    fix: "Make the array larger: the number of letters plus 1. Or leave the brackets empty, char name[] = ..., and the compiler counts for you.",
  })],
  [/^comparison with string literal/, () => ({
    mistake: "text-compare", title: "== does not compare the letters of two texts",
    why: "It compares the two addresses, so it asks whether both texts stand in the same place. The letters are not looked at.",
    fix: "Use strcmp(a, b) == 0 from string.h.",
  })],
  [/^.%s. directive output (?:may be )?truncated/, () => ({
    mistake: "text-cut", title: "The text may be longer than its place",
    why: "snprintf never writes past the end. It cuts off what does not fit, and here nobody would notice.",
    fix: "Store the number that snprintf gives back, and check whether it is smaller than the size of the array.",
  })],
  [/^.strncpy. (?:output|specified bound)/, () => ({
    mistake: "no-end-mark", title: "The copy may have no end mark",
    why: "If the text is not shorter than the number you give, strncpy fills every place with letters and does not write the \\0.",
    fix: "Use snprintf(copy, sizeof copy, \"%s\", text); It always writes the end mark.",
  })],
  [/makes pointer from integer without a cast/, () => ({
    mistake: "needs-address", title: "Here an address is needed, not a number",
    why: "A pointer holds the address of a place in memory. A normal number is not the address of one of your variables.",
    fix: "Put & in front of the variable to get its address: &left.",
  })],
  [/makes integer from pointer without a cast/, () => ({
    mistake: "address-as-value", title: "An address is used as if it were a number",
    why: "On one side stands a place for a number, and on the other side stands an address.",
    fix: "If you want the value in the place, put * in front of the pointer. If you want to keep the address, declare a pointer: int *p.",
  })],
  [/from incompatible pointer type/, () => ({
    mistake: "pointer-type", title: "The pointer and the place have different types",
    why: "An int * may only point to an int. Through the wrong type, the bytes would be read in the wrong way.",
    fix: "Give the pointer the same type as the variable: double *p for a double.",
  })],
  [/^function returns address of local variable/, () => ({
    mistake: "dangling", title: "The function hands back the address of a place that disappears",
    why: "A local variable exists only until its function ends. After that, the address leads to a place that no longer belongs to it.",
    fix: "Return the value itself. Or let the caller hand over the address of one of its own variables.",
  })],
  [/^invalid type argument of unary/, () => ({
    mistake: "star-needs-pointer", title: "* in front of a name needs a pointer",
    why: "*p means: go to the address that is stored in p. But this variable holds no address.",
    fix: "Use the name without *. Or check that the variable was declared as a pointer, such as int *p.",
  })],
  [/^assignment of read-only location/, () => ({
    mistake: "const-changed", title: "This place may only be read here",
    why: "const is a promise: through this name, the value will not be changed. The compiler stops everyone who breaks the promise.",
    fix: "Remove the assignment. If the function really has to change the value, remove const.",
  })],
  /* Collections */
  [/^expected expression before .\{. token/, () => ({
    mistake: "list-after-declaration", title: "A list in { } is allowed only where the array is created",
    why: "The list gives the first values. Later, the elements exist already, and each of them is changed on its own.",
    fix: "Write the list in the declaration, such as int a[3] = {1, 2, 3}; Later use a[0] = 1; or a loop.",
  })],
  [/^excess elements in array initializer/, () => ({
    mistake: "too-many-values", title: "There are more values than elements",
    why: "The number in the brackets says how many places there are. A value without a place is thrown away.",
    fix: "Make the number in the brackets larger, remove a value, or leave the brackets empty so that the compiler counts.",
  })],
  [/^array size missing in|^variable-sized object may not be initialized/, () => ({
    mistake: "array-size", title: "C needs a fixed number of elements here",
    why: "Together with a list of first values, the length must be a number that the compiler knows. A variable is not enough, not even a const one.",
    fix: "Write a number, or a name that was made with #define.",
  })],
  [/^called object .* is not a function/, () => ({
    mistake: "array-parentheses", title: "Parentheses after a name mean: call this function",
    why: "This name does not belong to a function. If it is an array, an element is chosen with square brackets.",
    fix: "Write a[1] and not a(1). If you wanted to multiply, write the *.",
  })],
  [/^subscripted value is neither array/, () => ({
    mistake: "not-an-array", title: "This name does not belong to an array",
    why: "Square brackets choose one element of an array. Here, the value in front of them is a single value.",
    fix: "Declare it with a length, such as int a[5], or remove the brackets. In a table with rows and columns, two pairs are enough: t[row][col].",
  })],
  [/^array subscript is not an integer/, () => ({
    mistake: "index-type", title: "An index must be a whole number",
    why: "There is an element 1 and an element 2, but nothing between them.",
    fix: "Use an int for the index.",
  })],
  [/^left-hand operand of comma expression has no effect/, () => ({
    mistake: "comma-index", title: "The value before this comma is thrown away",
    why: "A comma between two values means: calculate the first, forget it, and take the second. So t[1, 2] is only t[2].",
    fix: "For a row and a column, write two pairs of brackets: t[1][2].",
  })],
  [/^.sizeof. on array function parameter/, () => ({
    mistake: "sizeof-parameter", title: "Inside a function, sizeof cannot tell you the length of this array",
    why: "The function received only the address of the first element. sizeof gives the size of this address and not the size of the array.",
    fix: "Give the number of elements to the function as a parameter of its own.",
  })],
  [/^expected expression before .\]. token/, () => ({
    mistake: "empty-brackets", title: "There is nothing between these brackets",
    why: "Empty brackets are allowed only in some declarations, such as int a[] in the first line of a function. In a call, the name stands alone.",
    fix: "To hand over the whole array, write only its name: sum(a, 3). For one element, write its index.",
  })],
  [/discards .const. qualifier/, () => ({
    mistake: "const-lost", title: "This function does not promise to leave the array unchanged",
    why: "The array is const, but the function could write into it, because const is missing in its parameter.",
    fix: "If the function only reads, write const in front of its array parameter.",
  })],
  [/^array type has incomplete element type/, () => ({
    mistake: "columns-missing", title: "C must know how many columns a row has",
    why: "To find row 1, the program must know how long row 0 is. Only the first pair of brackets may stay empty.",
    fix: "Write the number of columns: int t[][4].",
  })],
  /* Software design: a type whose body is hidden */
  [/^(?:invalid use of incomplete typedef|invalid application of .sizeof. to incomplete type|storage size of .[^ ]+. isn.t known|dereferencing pointer to incomplete type)/, () => ({
    mistake: "hidden-type", title: "This file is not allowed to look inside this type",
    why: "The header only says that the type exists. Its members are written in the .c file of the module, so other files can keep the pointer but cannot see the inside, or its size.",
    fix: "Use the functions of the module (create, get, change, destroy). If you really need something new, add a function to the module.",
  })],
  /* Your own types */
  [/^invalid operands to binary [=!]= \(have .(?:struct|union) /, () => ({
    mistake: "struct-compare", title: "C cannot compare two structs with ==",
    why: "A struct can hold texts, numbers and gaps that nobody uses. C does not guess what \"equal\" should mean for all of that.",
    fix: "Compare the members that matter, one by one: strcmp for texts, == for numbers. A small function such as same_customer keeps this in one place.",
  })],
  [/^incompatible type for argument (\d+) of/, (m) => ({
    mistake: "argument-type", title: `Argument ${m[1]} has the wrong type`,
    why: "The call hands over a value that C cannot turn into the type of the parameter. A common case: the function wants a struct and gets its address, or it wants an address and gets the struct.",
    fix: "Compare the call with the first line of the function. If the parameter is a pointer, hand over the address with &. If it is not, leave the & away.",
  })],
  [new RegExp(`has no member named ${q}(\\w+)${q}`), (m) => ({
    mistake: "no-member", title: `This struct has no member called "${m[1]}"`,
    why: "After the dot or the arrow, C looks only at the members in the definition of the struct. The name must match exactly.",
    fix: "Look at the definition of the struct and copy the name of the member from there.",
  })],
  [/is a pointer; did you mean to use .->./, () => ({
    mistake: "arrow-needed", title: "This is a pointer to a struct, so it needs ->",
    why: "The dot works on a struct itself. A pointer only holds the address of a struct.",
    fix: "Write p->balance, which is short for (*p).balance.",
  })],
  [/^invalid type argument of .->. \(have .(?:struct|union) /, () => ({
    mistake: "dot-needed", title: "This is a struct, not a pointer, so it needs a dot",
    why: "The arrow first follows an address. Here there is no address to follow: the struct itself is right here.",
    fix: "Write a.balance with a dot.",
  })],
  [new RegExp(`^unknown type name ${q}(\\w+)${q}; use ${q}(struct|union|enum)${q} keyword`), (m) => ({
    mistake: "struct-keyword", title: `The type is called "${m[2]} ${m[1]}"`,
    why: `In C, the word ${m[2]} belongs to the name of the type. "${m[1]}" alone is unknown, unless a typedef gives it this short name.`,
    fix: `Write ${m[2]} ${m[1]}, or create a short name with typedef.`,
  })],
  [/^missing initializer for field/, () => ({
    mistake: "missing-field", title: "The list in { } has fewer values than the struct has members",
    why: "The values are given out in order. If one is forgotten, the next value lands in the wrong member, and the members at the end silently become 0.",
    fix: "Give every member a value, or name them: { .name = \"Nora\", .pin = 4711 }. Then the missing ones become 0 on purpose.",
  })],
  [/^assignment of member .\w+. in read-only object/, () => ({
    mistake: "const-changed", title: "This struct may only be read here",
    why: "The struct is const here, so none of its members may change. The compiler holds the function to its promise.",
    fix: "If the function really has to change the struct, remove const from its parameter.",
  })],
  [new RegExp(`^enumeration value ${q}(\\w+)${q} not handled in switch`), (m) => ({
    mistake: "switch-missing-case", title: `The switch forgets ${m[1]}`,
    why: "The switch works on an enum, and one of its names has no case. When the value is this one, nothing at all happens.",
    fix: `Add case ${m[1]}:. If doing nothing is right, write that case anyway, so the reader knows that it was not forgotten.`,
  })],
  [new RegExp(`^redeclaration of enumerator ${q}(\\w+)${q}`), (m) => ({
    mistake: "enum-name-twice", title: `Two enums both have a name ${m[1]}`,
    why: "The names inside every enum share one space with all other names of the file. So each name may exist only once, even in different enums.",
    fix: "Give the names a prefix that says where they belong, such as CARD_ACTIVE and LIGHT_ACTIVE.",
  })],
  /* The preprocessor */
  [/^macro expands to multiple statements/, () => ({
    mistake: "multi-statement-macro", title: "This macro is several statements, but the if guards only the first one",
    why: "The preprocessor pastes the text. An if without braces takes only the next statement, so the rest of the macro always runs.",
    fix: "Wrap the body of the macro in do { ... } while (0), so that it becomes one statement.",
  })],
  [/^macro "(\w+)" (?:requires|passed) (\d+) arguments?, but (?:only|takes just) (\d+)/, (m) => ({
    mistake: "macro-arguments", title: `${m[1]} gets the wrong number of arguments`,
    why: "A macro with parameters needs exactly as many arguments as its #define line names. The preprocessor counts the commas that are not inside parentheses.",
    fix: `Compare the call with the line #define ${m[1]}(...).`,
  })],
  [/^#if with no expression/, () => ({
    mistake: "if-no-expression", title: "#if has nothing to test",
    why: "#if needs a number to test. The name after it was defined as empty text, for example with #define DEBUG and nothing after it.",
    fix: "Ask with #ifdef DEBUG whether the name exists, or give it a value: #define DEBUG 1.",
  })],
  [/^#error/, () => ({
    mistake: "error-directive", title: "The program stopped itself with #error",
    why: "An #error line was kept by the preprocessor, so the build stops on purpose. The text after #error says why.",
    fix: "Read the message, and change the setting that it names. Do not delete the #error line: it protects you.",
  })],
  [/^static assertion failed/, () => ({
    mistake: "static-assert-failed", title: "A static_assert is false",
    why: "static_assert tests a fact while the program is built. The fact is not true here, so the build stops.",
    fix: "Read the message. Change the code so that the fact becomes true, or rethink the fact. Never just delete the line.",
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

/** Matched against the last line of the error report, in this order. */
const pythonRules: [RegExp, Omit<Explanation, "line" | "severity" | "original">][] = [
  [/^ZeroDivisionError/, { mistake: "divide-by-zero", title: "The program divided by zero", why: "Dividing by zero has no answer.", fix: "Check that the number is not 0 before dividing." }],
  [/^UnboundLocalError/, { mistake: "local-before-value", title: "A name inside the function has no value yet", why: "The function gives this name a value somewhere, so Python treats it as the function's own name. It is used before that value exists.", fix: "Give the name a value at the start of the function, or pass the value in as a parameter." }],
  [/^NameError/, { mistake: "undeclared-name", title: "Python does not know this name", why: "A name exists only after a value has been given to it. Upper and lower case are different. Text needs quotes, otherwise Python takes it for a name.", fix: "Check the spelling and the quotes, and check that the value is set before this line." }],
  [/^IndentationError: expected an indented block/, { mistake: "indentation", title: "The block after the colon is missing", why: "A line that ends with a colon needs at least one line below it that starts further right.", fix: "Move the lines that belong to it 4 spaces to the right." }],
  [/^(IndentationError|TabError)/, { mistake: "indentation", title: "The spaces at the start of a line are wrong", why: "Python uses the spaces at the start of a line to know which lines belong together.", fix: "Use 4 spaces for each level, and line up code in the same block." }],
  [/^SyntaxError: expected ':'/, { mistake: "missing-colon", title: "A colon is missing", why: "Lines that open a block, such as if, else, for, while and def, end with a colon.", fix: "Write : at the end of this line." }],
  [/^SyntaxError: (unterminated|EOL while|EOF while scanning)/, { mistake: "unclosed-quote", title: "A quote is not closed", why: "Text begins with a quote and must end with the same kind of quote, on the same line.", fix: "Find where the text should end, and close the quote there." }],
  [/^SyntaxError: '.' was never closed/, { mistake: "missing-paren", title: "A bracket is not closed", why: "Every opening (, [ or { needs its closing partner.", fix: "Count the brackets on this line, and add the missing one." }],
  [/^SyntaxError: (unmatched|closing parenthesis)/, { mistake: "extra-paren", title: "A closing bracket has no partner", why: "There is a ), ] or } that does not match an opening one.", fix: "Remove it, or change it so that it fits the opening bracket." }],
  [/^SyntaxError: invalid syntax\. Maybe you meant '=='/, { mistake: "assign-in-condition", title: "One = is not a question", why: "A single = gives a value to a name. Two of them, ==, compare.", fix: "To compare, write ==. To store a value, write the name on the left side of the =." }],
  [/^SyntaxError: Missing parentheses in call to 'print'/, { mistake: "print-parens", title: "print needs parentheses", why: "print is a function, and what it should print stands in parentheses.", fix: "Write print(...)." }],
  [/^SyntaxError: cannot assign to/, { mistake: "assign-direction", title: "Python cannot store a value there", why: "The name that receives the value stands on the left of the =. On the right stands the value.", fix: "Swap the two sides, or write a name on the left. If you wanted to compare, write ==." }],
  [/^SyntaxError: 'return' outside function/, { mistake: "return-outside", title: "return stands outside a function", why: "return hands back the result of a function, so it must be inside one.", fix: "Check the spaces at the start of the line. The return may be too far to the left." }],
  [/^SyntaxError: 'break' outside loop|^SyntaxError: 'continue' not properly/, { mistake: "break-outside", title: "break and continue work only inside a loop", why: "They control a loop, and there is no loop around this line.", fix: "Check the spaces at the start of the line. It may be too far to the left." }],
  [/^SyntaxError: non-default argument follows/, { mistake: "default-order", title: "A parameter without a standard value stands too late", why: "Python fills the parameters from left to right. After one that may be left out, there must not be one that is always needed.", fix: "Move the parameters without a standard value to the front of the def line." }],
  [/^SyntaxError: positional argument follows keyword/, { mistake: "argument-order", title: "A value without a name stands behind a named one", why: "Values without a name are matched by their place, so they must come first in the call.", fix: "Move the values without a name to the front, or give each of them its name." }],
  [/^SyntaxError: f-string: unmatched/, { mistake: "fstring-quotes", title: "The text ends too early", why: "Inside the braces of an f-string stands the same kind of quote as around it. In Python 3.10, that quote already ends the text.", fix: "Use the other kind inside: f\"{trip['name']}\". If there are no quotes inside the braces, count the brackets." }],
  [/^SyntaxError: f-string/, { mistake: "f-string-gap", title: "Something is wrong with the {...} in this text", why: "In a text with f in front, every { opens a gap for a value, and a } must close it. An empty gap is not allowed.", fix: "Check that every { has its }, with a name or a calculation between them. To print a brace itself, write it twice." }],
  [/^SyntaxError/, { mistake: "syntax", title: "Python could not read this line", why: "Something is missing or out of place, often a comma, a quote or a bracket.", fix: "Check this line and the line above it." }],
  [/^IndexError/, { mistake: "out-of-bounds", title: "You asked for a position that does not exist", why: "A list or a text with 3 items has the positions 0, 1 and 2.", fix: "Keep the position below len(...). If the list can be empty, check that first." }],
  [/^KeyError/, { mistake: "missing-key", title: "The dictionary has no such key", why: "Square brackets work only for keys that exist.", fix: "Check with `in` first, or use .get(key)." }],
  [/^TypeError: (can only concatenate|unsupported operand|.*must be str)/, { mistake: "wrong-type", title: "Two kinds of values do not fit together", why: "Text and numbers cannot be added. The value None, which means \"nothing\", cannot be calculated with either.", fix: "Look at the two types in the message. Convert with int(...) or str(...), or find out why a value is None." }],
  [/^TypeError: '.+' not supported between/, { mistake: "compare-types", title: "These two values cannot be compared", why: "Python cannot say if a text is larger than a number. What input() gives you is always text.", fix: "Convert the text with int(...) or float(...) before you compare." }],
  [/^TypeError: .*(missing \d+ required|takes .* positional argument|unexpected keyword)/, { mistake: "wrong-arguments", title: "The function got the wrong number of values", why: "The call must give one value for every parameter of the function that has no standard value.", fix: "Compare the call with the first line of the function." }],
  [/^TypeError: .*got multiple values for argument/, { mistake: "double-argument", title: "One parameter got two values", why: "It got one value by its place in the call, and another one by its name.", fix: "Remove one of the two. The message names the parameter." }],
  [/^TypeError: '(str|tuple)' object does not support item assignment/, { mistake: "immutable", title: "This value cannot be changed in place", why: "A text or a tuple never changes after it was made.", fix: "Build a new text, or use a list if single items must change." }],
  [/^TypeError: '\w+' is an invalid keyword argument/, { mistake: "unknown-setting", title: "The function has no setting with this name", why: "Settings such as sep and end work only when they are spelled exactly right, in small letters.", fix: "Compare the name in the message with the correct one. For print, the common ones are sep and end." }],
  [/^TypeError: '\w+' object is not callable/, { mistake: "not-a-function", title: "This is not a function", why: "Parentheses after a name mean: call it. But the name holds an ordinary value. Perhaps the program gave the name of a function a new value.", fix: "Remove the parentheses, or give your variable another name." }],
  [/^TypeError: '\w+' object is not (subscriptable|iterable)/, { mistake: "not-a-list", title: "This value has no items", why: "Square brackets and for need something with several items, such as a list, a text or a dictionary.", fix: "Check what the name really holds, for example with print(type(name))." }],
  [/^TypeError: unhashable type/, { mistake: "unhashable", title: "This value cannot be a key", why: "The keys of a dictionary and the items of a set must be values that never change. A list, a dictionary or a set can change.", fix: "Use a text, a number or a tuple as the key. For two values together, write (a, b) and not [a, b]." }],
  [/^TypeError/, { mistake: "wrong-type", title: "This kind of value does not fit here", why: "The operation needs another type of value.", fix: "Read the types in the message, and check what the names on this line really hold." }],
  [/^AttributeError: 'NoneType'/, { mistake: "none-value", title: "The value is None, which means \"nothing\"", why: "Some functions, such as .sort() and .append(), change a list and return None. If you store what they return, you lose the list.", fix: "Find the line that gave this name its value. Do not write x = x.sort(). Write x.sort() alone." }],
  [/^AttributeError/, { mistake: "no-such-method", title: "This value cannot do that", why: "What stands after the dot must exist for this type of value. A list has .append, a text does not.", fix: "Check the spelling after the dot, and check the type of the value." }],
  [/^ValueError: invalid literal for int|^ValueError: could not convert/, { mistake: "bad-number", title: "This text is not a number", why: "int(\"12\") works, int(\"abc\") and int(\"\") do not. int(\"2.5\") does not work either, because 2.5 is not a whole number.", fix: "Look at the text in the message. Check the input before you convert it." }],
  [/^ValueError: .*unpack/, { mistake: "unpack", title: "The number of names and values is different", why: "a, b = ... needs exactly two values on the right.", fix: "Count the names on the left and the values on the right." }],
  [/^ValueError: Unknown format code/, { mistake: "format-code", title: "This format does not fit the kind of value", why: "What stands after the colon in {...} must suit the type. For example, .2f works for numbers but not for text, even if the text looks like a number.", fix: "Check where the value comes from. If it came from input(), convert it with int(...) or float(...) first." }],
  [/^ValueError/, { mistake: "bad-value", title: "The value has the right type but makes no sense here", why: "The function cannot work with this value.", fix: "Read the message, and look at the value that the program really received." }],
  [/^EOFError/, { mistake: "no-input", title: "The program asked for input, but there was none left", why: "Every input() needs a line to read.", fix: "Type enough lines in the Input box before you run, or check how often input() is called." }],
  [/^RecursionError/, { mistake: "endless-recursion", title: "The function called itself too many times", why: "Each call waits for the next one, and Python stops at about 1000 calls.", fix: "Find the case in which the function must not call itself. Does every call come closer to it?" }],
  [/^(ModuleNotFoundError|ImportError)/, { mistake: "no-module", title: "Python cannot find this module", why: "The name after import is misspelled, or the module is not part of Python itself.", fix: "Check the spelling. Here, only the modules that come with Python are available." }],
  [/^FileNotFoundError/, { mistake: "no-file", title: "There is no file with this name", why: "The program tried to open a file that does not exist in this folder.", fix: "Check the name, or create the file first." }],
  [/^AssertionError/, { mistake: "assertion-failed", title: "An assert found a false condition", why: "assert checks a fact that must be true at this point. It was false, so the program stopped on purpose.", fix: "Find out which earlier line broke this fact, and fix that line." }],
  [/^RuntimeError: (dictionary|Set) changed size/, { mistake: "changed-while-looping", title: "The dictionary or set changed during the loop", why: "A loop goes through it, and at the same time something was added or removed. Python then no longer knows what comes next.", fix: "Loop over a list of the keys: for key in list(d). Then you may add and remove." }],
  [/^[A-Z]\w*(Error|Exception|Interrupt)\b/, { mistake: "exception", title: "The program stopped with an error", why: "Python met a situation that the program does not handle.", fix: "Read the last line of the message: it names the kind of problem and gives details." }],
];

/** For each line of trouble on the screen of a script. The first rule that fits wins. */
const bashRules: [RegExp, Omit<Explanation, "line" | "severity" | "original">][] = [
  [/\[\d*\S*: command not found|\[\[\S+: command not found/, { mistake: "test-spaces", title: "The brackets of a test need spaces", why: "[ and [[ are commands with a name of their own. Without a space after them, Bash looks for a command with a longer name.", fix: "Write a space after [[ and before ]], as in [[ $x -gt 3 ]]." }],
  [/: command not found/, { mistake: "unknown-command", title: "Bash does not know this command", why: "The first word of a line is always taken for a command. Perhaps it is misspelled. Or there are spaces around the = of a variable: with name = Ines, Bash looks for a command called name.", fix: "Check the spelling. To store a value, write name=Ines without any space." }],
  [/unexpected EOF while looking for matching [`']["'`]/, { mistake: "unclosed-quote", title: "A quote is not closed", why: "Text that begins with a quote ends only at the next quote of the same kind. Bash read to the end of the file and did not find it.", fix: "Start at the line shown, and look for the quote without a partner." }],
  [/unexpected EOF while looking for matching/, { mistake: "missing-paren", title: "A bracket is not closed", why: "Every $( needs a ), and every ${ needs a }.", fix: "Look for the opening one without a partner, from the line shown on." }],
  [/syntax error: unexpected end of file/, { mistake: "missing-end", title: "A block is not closed", why: "if ends with fi, for and while end with done, case ends with esac, and { ends with }. Bash reached the end of the file before one of them came.", fix: "Go through the blocks from top to bottom, and find the one without its last word." }],
  [/syntax error near unexpected token `(?!newline)[a-z]\w*'/, { mistake: "missing-separator", title: "Bash did not expect this word here", why: "Before it, a then or a do may be missing. Both stand on a new line, or after a semicolon. A done or fi without its beginning gives the same message.", fix: "Write if ...; then and for ...; do. Then check that every block has a beginning and an end." }],
  [/syntax error near unexpected token/, { mistake: "syntax", title: "Bash could not read this line", why: "A character stands where Bash cannot use it. Often a bracket, & or ; is outside of quotes.", fix: "Look at the character in the message. If it belongs to a text, put the text into quotes." }],
  [/syntax error in conditional expression|unexpected (token|argument) `.*' (in|to) conditional|conditional binary operator expected/, { mistake: "test-syntax", title: "Bash could not read this test", why: "Inside [[ ]], every part needs spaces around it: the values, the operator and the brackets.", fix: "Compare the line with [[ $a -gt 3 ]] or [[ $a == yes ]]." }],
  [/: too many arguments/, { mistake: "unquoted", title: "A value fell apart into several words", why: "Without quotes, Bash splits the value of a variable at its spaces. The command then gets more words than it can use.", fix: "Put the variable into double quotes: \"$name\"." }],
  [/unary operator expected/, { mistake: "empty-in-test", title: "One side of the test is empty", why: "The variable has no value. Without quotes, nothing at all is left of it.", fix: "Write \"$name\" with quotes, or use [[ ]]." }],
  [/integer expression expected/, { mistake: "not-a-number", title: "This is not a whole number", why: "-eq, -gt, -lt and their family compare whole numbers only.", fix: "Check what the variable holds. To compare text, use == inside [[ ]]." }],
  [/division by 0/, { mistake: "divide-by-zero", title: "The script divided by zero", why: "Dividing by zero has no answer.", fix: "Check that the number is not 0 before you divide." }],
  [/value too great for base/, { mistake: "leading-zero", title: "A number with a 0 in front is read differently", why: "Bash takes numbers such as 08 and 09 for octal numbers, which use only the digits 0 to 7.", fix: "Write 10#$n inside $(( )), so that Bash uses the ordinary ten digits." }],
  [/invalid arithmetic operator|(operand|expression) expected|syntax error in expression|syntax error: invalid/, { mistake: "bad-arithmetic", title: "Bash cannot calculate this", why: "$(( )) works with whole numbers and + - * / %. A point as in 2.5, a text or a missing number does not fit.", fix: "Print the values before the calculation, and look for the one that is not a whole number." }],
  [/unbound variable/, { mistake: "unset-variable", title: "This variable has no value", why: "With set -u, a script stops when it uses a name that never got a value. Often the name is misspelled.", fix: "Check the spelling, or give it a standard value with ${name:-value}." }],
  [/bad substitution/, { mistake: "bad-substitution", title: "Bash cannot read what stands in ${ }", why: "Between ${ and } stands a name, perhaps with one of the special signs after it. Spaces are not allowed. To run a command, use $( ).", fix: "Remove the spaces, or use round brackets for a command." }],
  [/ambiguous redirect/, { mistake: "ambiguous-redirect", title: "It is not clear which file is meant", why: "After > or < stands a variable that is empty or has several words.", fix: "Put it into quotes, and check that it has a value: > \"$file\"." }],
  [/readonly variable/, { mistake: "readonly", title: "This variable must not change", why: "It was made with readonly, so nobody can give it a new value.", fix: "Use another name for the new value." }],
  [/not a valid identifier/, { mistake: "bad-name", title: "This cannot be the name of a variable", why: "A name has letters, digits and _, and does not begin with a digit. When you give it a value, there is no $ in front.", fix: "Write name=value, without $ and without other signs in the name." }],
  [/: Permission denied/, { mistake: "no-permission", title: "You are not allowed to do this", why: "Each file says who may read it, change it and run it. A new script may be read, but not run.", fix: "Look with ls -l. To make your own script runnable, use chmod +x." }],
  [/Is a directory|omitting directory|-r not specified/, { mistake: "is-a-folder", title: "This is a folder, not a file", why: "Some commands work only with files. cp and rm need an extra option for a folder with everything in it.", fix: "Check the name with ls. For a whole folder, use -r, and think twice before rm -r." }],
  [/Not a directory/, { mistake: "not-a-folder", title: "This is a file, not a folder", why: "The path continues behind the name of a file, or cd got a file.", fix: "Look at the path step by step with ls." }],
  [/File exists/, { mistake: "exists", title: "This name is already taken", why: "There is already a file or a folder with this name.", fix: "Choose another name. mkdir -p does not complain if the folder is already there." }],
  [/Directory not empty/, { mistake: "not-empty", title: "The folder is not empty", why: "rmdir removes only empty folders. That protects you.", fix: "Look into the folder first with ls -a." }],
  [/No such file or directory/, { mistake: "no-file", title: "There is no file or folder with this name", why: "Bash looks from the folder in which you are now. Capital letters count, and a name with spaces needs quotes.", fix: "Look with pwd and ls. Then check each part of the path." }],
  [/missing (file |destination file )?operand/, { mistake: "missing-argument", title: "The command needs one more word", why: "For example, cp needs to know what to copy and where to. An empty variable has the same effect.", fix: "Check the words after the command, and the values of the variables in them." }],
  [/invalid option|unrecognized option/, { mistake: "bad-option", title: "The command does not know this option", why: "Words that begin with - are options, and each command has its own.", fix: "Check the option in the manual (man), or look for a missing space." }],
  [/numeric argument required/, { mistake: "not-a-number", title: "A whole number belongs here", why: "exit and return hand over a number from 0 to 255. Text is printed with echo.", fix: "Print the result with echo, and catch it with $( )." }],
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
    // A Python report names the error at the start of a line at the end. Its message may have more lines after that.
    const named = /main\.py", line \d+/.test(r.stderr) ? r.stderr.trim().split("\n").reverse().find((l) => /^[A-Z][\w.]*(Error|Exception|Interrupt|Iteration)\b/.test(l)) : undefined;
    const python = named && pythonRules.find(([p]) => p.test(named));
    const original = named ?? r.stderr.trim().split("\n").at(-1);
    if (python) add({ ...python[1], line, original });
    // Module "The preprocessor": assert found a false condition and stopped the program on purpose.
    else if (/Assertion .* failed\./.test(r.stderr)) add({ mistake: "assertion-failed", title: "An assert found a false condition", why: "assert checks a fact that must always be true at this point. It was false, so the program stopped itself, on purpose, before it could do damage.", fix: "Read the condition in the message. Find out which earlier line broke this fact, and fix that line. Do not delete the assert.", line, original });
    else if (/division by zero/.test(r.stderr) || r.signal === "SIGFPE") add({ mistake: "divide-by-zero", title: "The program divided by zero", why: "Dividing an integer by zero has no answer, so the program crashes.", fix: "Check that the number is not 0 before dividing.", line, original });
    // Module "Bits and bytes": a shift that C does not allow.
    else if (/runtime error: (?:left shift of|shift exponent)/.test(r.stderr)) add({ mistake: "bad-shift", title: "A shift went too far", why: "A left shift of a number with a sign must fit into the type, and the count of places must be smaller than the number of bits in the type. Otherwise the result is undefined, and the program may do anything.", fix: "Use an unsigned type for bits, write 1u instead of 1, and keep the count between 0 and the number of bits minus 1.", line, original });
    else if (/(?:overflow:|runtime error: division of) .*cannot be represented/.test(r.stderr)) add({ mistake: "overflow", title: "A number became too big for its type", why: "An int has a largest value (usually 2147483647). Going past it is an error in C, so the result cannot be trusted.", fix: "Use a larger type such as long long, or check the size first.", line, original });
    else if (/buffer-overflow|out of bounds/.test(r.stderr)) add({ mistake: "out-of-bounds", title: "The program went past the end of an array", why: "An array with 3 items has the positions 0, 1 and 2. There is no position 3.", fix: "Check the loop condition. It is often < that is needed, not <=.", line, original });
    else if (/unexpected format specifier/.test(r.stderr) && all.some((e) => e.mistake === "single-percent")) { /* The compiler's warning already explains it, with its line. */ }
    else if (/(?:load of|store to|member access within) null pointer/.test(r.stderr)) add({ mistake: "null-pointer", title: "The program followed a pointer that points nowhere", why: "The pointer holds NULL, which means: no place. There is nothing to read or to change there.", fix: "Look where the pointer gets its value. Give it the address of a variable, or check that it is not NULL before you use *.", line, original });
    // Module "Memory you control": memory from malloc that was already given back.
    // A pointer that was never given a value can happen to hold an old heap address: then the warning about it is the real cause.
    else if (/heap-use-after-free/.test(r.stderr) && !all.some((e) => e.mistake === "uninitialized")) add({ mistake: "use-after-free", title: "The program used memory after it was freed", why: "After free, the memory belongs to the system again. The pointer still holds the old address, but nothing there is yours.", fix: "Use the memory only before free. Set the pointer to NULL right after free, so a later mistake is easy to see.", line, original });
    else if (/double-free/.test(r.stderr)) add({ mistake: "double-free", title: "The same memory was freed twice", why: "Each piece from malloc may be freed exactly once. Often two pointers hold the same address, and both are freed.", fix: "Decide who owns the memory, and let only that part of the program call free. Set the pointer to NULL after free.", line, original });
    else if (/attempting free on address which was not malloc/.test(r.stderr) || /Memory error: attempting free/.test(r.stderr)) add({ mistake: "bad-free", title: "free got an address that did not come from malloc", why: "free can only give back memory that malloc, calloc or realloc handed out, and only the address of its first place.", fix: "Pass free exactly the pointer that malloc returned. Never free a normal variable or an array.", line, original });
    else if (/stack-use-after/.test(r.stderr)) add({ mistake: "dangling", title: "The pointer leads to a variable that no longer exists", why: "A variable disappears at the end of its block or its function. The pointer still holds the old address.", fix: "Create the variable in a block that lasts at least as long as the pointer.", line, original });
    else if (/stack-overflow/.test(r.stderr)) add({ mistake: "endless-recursion", title: "The program ran out of room for function calls", why: "Every call needs some memory until it has finished. Most often, a function calls itself again and again and never stops.", fix: "Find the case in which the function must not call itself. Does every call come closer to it?", line, original });
    else add({ mistake: "bad-memory", title: "The program used memory that is not its own", why: "This often comes from a forgotten & in scanf, or a pointer that points nowhere.", fix: "Check the line shown, and any scanf above it.", line, original });
  }
  // A script goes on after an error, so there can be several, also when it ran to its end.
  if (/^(main\.sh: |[a-z]+: .)/m.test(r.stderr) && !/Traceback|Sanitizer|runtime error/.test(r.stderr)) for (const l of r.stderr.split("\n")) {
    const rule = bashRules.find(([p]) => p.test(l));
    if (rule && !now.some((e) => e.mistake === rule[1].mistake) && now.length < 3) add({ ...rule[1], line: Number(l.match(/^main\.sh: line (\d+)/)?.[1]) || undefined, original: l });
  }
  return [...now, ...all];
}
