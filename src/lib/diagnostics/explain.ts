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
  // C++ AI & Real Work: Eigen and OpenCV.
  [new RegExp(`^((?:Eigen|opencv2)/[\\w./]+): No such file or directory`), (m) => ({
    mistake: "missing-header", title: `There is no header called ${m[1]}`,
    why: "An #include line asks for a file by its exact name, including capital letters. One wrong letter is enough to miss it.",
    fix: "Check the name: Eigen headers are <Eigen/Dense> or <Eigen/Core>, OpenCV headers look like <opencv2/core.hpp> and <opencv2/imgproc.hpp>.",
  })],
  [new RegExp(`^${q}(Eigen|cv)${q} (?:was not declared in this scope|has not been declared)`), (m) => ({
    mistake: "missing-include", title: `The compiler does not know ${m[1]}:: yet`,
    why: `${m[1]} is the name space of a library. It exists only after the library's header has been included above this line.`,
    fix: m[1] === "Eigen" ? "Add #include <Eigen/Dense> at the top." : "Add #include <opencv2/core.hpp> (and <opencv2/imgproc.hpp> for blur, resize and so on) at the top.",
  })],
  [/YOU_MIXED_MATRICES_OF_DIFFERENT_SIZES|YOU_MIXED_DIFFERENT_NUMERIC_TYPES|INVALID_MATRIX_PRODUCT|YOU_TRIED_CALLING_A_VECTOR_METHOD_ON_A_MATRIX/, (m) => ({
    mistake: "eigen-shape", title: "The shapes of these matrices do not fit",
    why: m[0] === "YOU_MIXED_DIFFERENT_NUMERIC_TYPES" ? "One side holds float and the other double (or int). Eigen does not mix them silently." : "Eigen knows the sizes of fixed matrices while compiling. Adding needs two matrices of the same size; multiplying needs the columns of the left one to equal the rows of the right one.",
    fix: "Write down rows x columns of every matrix in this line, and check the rule. For different number types, use .cast<double>().",
  })],
  // C++ Intermediate module "Programs in several files".
  [new RegExp(`^([\\w./-]+\\.hpp): No such file or directory`), (m) => ({
    mistake: "missing-header", title: `There is no file called ${m[1]}`,
    why: "An #include line asks for a file by its exact name. One wrong letter is enough to miss it.",
    fix: "Compare the name in this line with the name of the header, letter by letter.",
  })],
  [new RegExp(`^aggregate ${q}(?:\\w+ )*(\\w+) \\w+${q} has incomplete type`), (m) => ({
    mistake: "incomplete-type", title: `The compiler knows the name ${m[1]}, but not what is inside`,
    why: "The type was only announced here. To create a variable, the compiler must know its members and its size.",
    fix: "Include the header that holds the complete struct.",
  })],
  [new RegExp(`^${q}(string|vector|map|ostream)${q} in namespace ${q}std${q} does not name a`), (m) => ({
    mistake: "missing-include", title: `The compiler does not know std::${m[1]} yet`,
    why: "The compiler reads from top to bottom. When it reaches this line, nobody has told it about this type. A header must include everything that it needs itself.",
    fix: `Add #include <${m[1] === "ostream" ? "iostream" : m[1]}> to this file, above this line.`,
  })],
  [new RegExp(`^${q}(\\w+)${q} is not captured`), (m) => ({
    mistake: "not-captured", title: `The lambda cannot see ${m[1]}`,
    why: `A lambda sees only its own parameters, and the names listed between its square brackets. ${m[1]} lives outside of it.`,
    fix: `Write ${m[1]} between the brackets: [${m[1]}] gives the lambda a copy, [&${m[1]}] lets it use the original.`,
  })],
  [new RegExp(`^too many initializers for ${q}(std::array<[^>]+>)${q}`), (m) => ({
    mistake: "too-many-values", title: "More values than places",
    why: `A ${m[1]} has a fixed number of places, and the braces hold more values than that.`,
    fix: "Remove values, or make the number in the angle brackets larger. If the number of values can change, use std::vector.",
  })],
  [new RegExp(`^${q}(\\w+)${q} was not declared in this scope; did you mean ${q}((?!std::)\\w+(?:::\\w+)+)${q}`), (m) => ({
    mistake: "missing-qualifier", title: `"${m[1]}" is known only by its full name`,
    why: `There is a ${m[1]}, but it lives inside of ${m[2].slice(0, m[2].lastIndexOf("::"))}. From here, the compiler does not look in there by itself.`,
    fix: `If this is the one that you mean, write ${m[2]}.`,
  })],
  [new RegExp(`^${q}(\\w+)${q} is not a member of ${q}((?!std${q})[\\w:]+)${q}`), (m) => ({
    mistake: "not-a-member", title: `There is no ${m[1]} in ${m[2]}`,
    why: `The compiler knows ${m[2]} and has looked inside. It has not found this name there.`,
    fix: `Check the spelling, and look at the place where ${m[2]} is written: is ${m[1]} really in it?`,
  })],
  [new RegExp(`^${q}(\\w+)${q} has not been declared$`), (m) => ({
    mistake: "undeclared-name", title: `The compiler does not know "${m[1]}"`,
    why: "In front of :: the compiler expects a namespace or a type that it has already met in this file.",
    fix: `Check the spelling of ${m[1]}. If it comes from a header, include that header.`,
  })],
  [new RegExp(`^reference to ${q}(\\w+)${q} is ambiguous`), (m) => ({
    mistake: "ambiguous-name", title: `"${m[1]}" could mean two different things`,
    why: "The compiler has found this name in more than one place, and both places count equally. It does not guess. The usual reason is a line with using namespace.",
    fix: `Remove the using namespace line, and write the full name, with the namespace and :: in front of ${m[1]}.`,
  })],
  [new RegExp(`^call of overloaded ${q}(\\w+)\\(\\)${q} is ambiguous`), (m) => ({
    mistake: "ambiguous-call", title: `Several functions called "${m[1]}" fit this call equally well`,
    why: "The parentheses are empty, so the values cannot decide. Two namespaces that are both opened with using, or default values, can cause this.",
    fix: `Say which one you mean: write its namespace and :: in front of ${m[1]}.`,
  })],
  [new RegExp(`^cannot convert ${q}int${q} to ${q}([A-Z]\\w*)${q}`), (m) => ({
    mistake: "enum-conversion", title: `A number does not turn into a ${m[1]} by itself`,
    why: `${m[1]} has its own values with their own names. A plain number is not one of them.`,
    fix: `Use one of the names: ${m[1]}:: and then the name. If the number comes from outside, check it first and then choose the name.`,
  })],
  [new RegExp(`^cannot convert ${q}([A-Z]\\w*)${q} to ${q}int${q}`), (m) => ({
    mistake: "enum-conversion", title: `A ${m[1]} does not turn into a number by itself`,
    why: "This is a protection: with the names, you should compare and choose, not calculate.",
    fix: "If you really need the number, say it openly: static_cast<int>(value).",
  })],
  [new RegExp(`^${q}(\\w+)${q} conflicts with a previous declaration`), (m) => ({
    mistake: "enum-name-twice", title: `The name ${m[1]} is already used here`,
    why: "The names of an old enum (without class) stand outside of it, together with all other names. So each of them may exist only once.",
    fix: "Write enum class in place of enum. Then the names stay inside.",
  })],
  // C++ module "Functions". The words differ from those for C, so a C program never gives them.
  [new RegExp(`^too (few|many) arguments to function ${q}.*?(\\w+)\\(`), (m) => ({
    mistake: "argument-count", title: `"${m[2]}" was called with too ${m[1]} values`,
    why: "A call must hand over one value for each parameter of the function, except for parameters with a default value.",
    fix: `Look at the first line of "${m[2]}" and count its parameters. Then compare with the call.`,
  })],
  [/^no return statement in function returning non-void/, () => ({
    mistake: "missing-return", title: "The function promises a value, but it has no return",
    why: "The type in front of its name says what comes back. The function calculates something and then ends without handing it over.",
    fix: "Add a return with the value. If nothing should come back, write void in front of the name.",
  })],
  [new RegExp(`^no match for ${q}operator<<${q}.*ostream.*and ${q}void${q}`), () => ({
    mistake: "void-as-value", title: "This function gives nothing back, so there is nothing to print",
    why: "void in front of the name means: there is no return value. std::cout waits for a value and gets none.",
    fix: "Call the function on a line of its own. Or let it return a value, with a type such as int.",
  })],
  [/^return-statement with a value, in function returning .void./, () => ({
    mistake: "return-mismatch", title: "A void function cannot return a value",
    why: "The first line of the function says void, so nobody expects a value from it.",
    fix: "Write the type of the value in place of void, or write return; without a value.",
  })],
  [/^return-statement with no value, in function returning/, () => ({
    mistake: "return-mismatch", title: "This return has no value",
    why: "The first line of the function promises a value, and this return does not hand one over.",
    fix: "Write the value behind return. If there is nothing to give back, the type of the function must be void.",
  })],
  [new RegExp(`^statement is a reference, not call, to function ${q}(\\w+)${q}`), (m) => ({
    mistake: "call-parentheses", title: `"${m[1]}" is named here, but not called`,
    why: "The name alone only means the function. The parentheses are the order to run it.",
    fix: `Write ${m[1]}(); with parentheses, even if there is nothing between them.`,
  })],
  [/^a function-definition is not allowed here/, () => ({
    mistake: "nested-function", title: "A function cannot be written inside another function",
    why: "Functions stand next to each other in the file. This one begins before the function above it has ended.",
    fix: "Move the whole function above main. If it already stands there, a closing brace } is missing above this line.",
  })],
  [new RegExp(`^expected unqualified-id before ${q}\\{${q}`), () => ({
    mistake: "header-semicolon", title: "This block has no function that it belongs to",
    why: "Most often, there is a ; at the end of the line above. It ends the line, so the { stands alone.",
    fix: "Remove the ; between the first line of the function and its {. If there is none, count the braces above.",
  })],
  [new RegExp(`^expected primary-expression before ${q}(?:int|double|char|bool|const)${q}`), () => ({
    mistake: "type-in-call", title: "There is a type where C++ wants a value",
    why: "Types belong into the first line of a function. A call hands over only values.",
    fix: "Remove the type from the call: price(age), not price(int age).",
  })],
  [new RegExp(`^declaration of ${q}.*?(\\w+)${q} shadows a parameter`), (m) => ({
    mistake: "declared-twice", title: `"${m[1]}" is already a parameter of this function`,
    why: "A parameter is a variable of the function. It exists from the first line of the body on, and it already has a value.",
    fix: "Remove the type to use the parameter, or choose another name for the new variable.",
  })],
  [new RegExp(`^unused parameter ${q}(\\w+)${q}`), (m) => ({
    mistake: "unused-variable", title: `The parameter "${m[1]}" is never used`,
    why: "Every call must hand over this value, but the function does nothing with it.",
    fix: "Use it, or remove it from the function and from the calls. Also check the spelling in the body.",
  })],
  [new RegExp(`^ISO C\\+\\+ forbids declaration of ${q}(\\w+)${q} with no type`), (m) => ({
    mistake: "missing-type", title: `The type in front of "${m[1]}" is missing`,
    why: "The first word says what comes back from the function. C++ does not guess it.",
    fix: `Write the type of the result, such as int, or void if nothing comes back: void ${m[1]}(...).`,
  })],
  [new RegExp(`^cannot bind non-const lvalue reference of type ${q}(.+?)&${q}(?: \\{aka .+?\\})? to`), (m) => ({
    mistake: "reference-needs-variable", title: "This reference needs a variable of exactly this type",
    why: `A parameter with & becomes a second name for a variable, so that the function can change it. A plain value, a result, or a variable of another type cannot be changed as ${m[1].replace(/std::(?:__cxx11::)?basic_string<char>|std::string/, "std::string")}.`,
    fix: "Hand over a variable of the same type. If the function only reads the value, use const and & together, or no & at all.",
  })],
  [new RegExp(`^binding reference of type ${q}.+?&${q} to ${q}const .* discards qualifiers`), () => ({
    mistake: "const-change", title: "This variable is const, but the function may change it",
    why: "The parameter has an & without const. That is a permission to change the original, and a const variable does not allow it.",
    fix: "If the function only reads, write const in front of the type of its parameter. Otherwise hand over a variable that is not const.",
  })],
  [new RegExp(`^assignment of read-only reference ${q}(\\w+)${q}`), (m) => ({
    mistake: "const-change", title: `"${m[1]}" is a const reference, so it may only be read`,
    why: "const is a promise that nothing is changed through this name. The compiler holds the function to it.",
    fix: "Work with a variable of your own. If the function is meant to change the original, remove const.",
  })],
  [new RegExp(`^${q}(\\w+)${q} declared as reference but not initialized`), (m) => ({
    mistake: "reference-empty", title: `"${m[1]}" is a second name, but for what?`,
    why: "A reference is another name for a variable that already exists. It must be told which one at the moment it is created.",
    fix: `Write the variable directly behind it: int& ${m[1]} = original;`,
  })],
  [new RegExp(`^reference to local variable ${q}(\\w+)${q} returned`), (m) => ({
    mistake: "dangling", title: `The function gives back a second name for "${m[1]}", which disappears`,
    why: "A local variable exists only until its function ends. After that, the reference leads to nothing.",
    fix: "Return the value itself: remove the & from the type in front of the name of the function.",
  })],
  [new RegExp(`^invalid initialization of reference of type ${q}(?:const )?(?:std::)?string&.*from expression of type ${q}(?:int|double|char)${q}`), () => ({
    mistake: "number-as-text", title: "This is a number, but text belongs here", why: "The function wants a std::string, and a number does not turn into text by itself.", fix: 'Use std::to_string(number), or put quotes around it: "5".',
  })],
  [new RegExp(`^call of overloaded ${q}(\\w+)\\(.*${q} is ambiguous`), (m) => ({
    mistake: "ambiguous-call", title: `Several functions called "${m[1]}" fit this call equally well`,
    why: "The compiler compares the types in the call with every function of this name. None of them is better than the others, and it does not guess.",
    fix: "Hand over exactly the types that one of them asks for, for example 2.0 in place of 2. Or give the functions different names.",
  })],
  [new RegExp(`^ambiguating new declaration of ${q}.*?(\\w+)\\(`), (m) => ({
    mistake: "overload-by-return", title: `Two functions "${m[1]}" differ only in what they give back`,
    why: "The compiler chooses by the values in the call. If the parameters are the same, it cannot know which of the two is meant.",
    fix: "Give one of them another name. If one line is only the announcement of the other, make their types equal.",
  })],
  [new RegExp(`^redefinition of ${q}.*?(\\w+)\\(`), (m) => ({
    mistake: "defined-twice", title: `The function "${m[1]}" is written twice with the same parameters`,
    why: "Functions may share a name only if their parameters have different types or a different number. The names of the parameters do not count.",
    fix: "Delete one of them, or give it another name.",
  })],
  [/^default argument missing for parameter/, () => ({
    mistake: "default-order", title: "A parameter without a default stands behind one with a default",
    why: "Values are given out from left to right, so only the last ones can be left away in a call.",
    fix: "Move the parameters with a default value to the end.",
  })],
  [/^default argument given for parameter/, () => ({
    mistake: "default-twice", title: "The default value is written twice",
    why: "The compiler already learned it from the announcement above. A second one is not allowed, even if it is the same.",
    fix: "Keep it in the first place, which is the announcement, and remove it here.",
  })],
  // C++ only: these messages name std or an operator, so a C program never gives them.
  [new RegExp(`^expected ${q};${q} after (struct|class) definition`), (m) => ({
    mistake: "missing-semicolon", title: `A semicolon is missing after the } of the ${m[1]}`,
    why: "The } of a function needs no semicolon, but the description of a type does.", fix: "Write }; at its end.",
  })],
  [new RegExp(`^request for member ${q}(\\w+)${q} in ${q}(\\w+)${q}, which is of pointer type`), (m) => ({
    mistake: "arrow-needed", title: `"${m[2]}" is a pointer, so it needs an arrow and not a dot`,
    why: "A pointer holds only an address. The arrow follows the address first, and then takes the member.", fix: `Write ${m[2]}->${m[1]}.`,
  })],
  [new RegExp(`^missing initializer for member ${q}(?:\\w+::)*(\\w+)${q}`), (m) => ({
    mistake: "missing-initializer", title: `The braces hold no value for "${m[1]}"`,
    why: "Values in braces fill the members from the first to the last. There were fewer values than members, so the rest is filled with zero or empty.", fix: `Add the value, or give ${m[1]} a standard value where the struct is described.`,
  })],
  [new RegExp(`^invalid conversion from ${q}(int|char)${q} to ${q}(?:int|char)\\*${q}`), (m) => ({
    mistake: "address-missing", title: "A pointer needs an address, and this is a value", why: `On the left stands a pointer. On the right stands the ${m[1]} itself, and not the place where it lives.`, fix: "Write & in front of the variable: int* p = &number;",
  })],
  [new RegExp(`^${q}(cout|cin|endl|cerr|string|vector|map|set|getline|sort|to_string|stoi)${q} (?:was not declared|does not name a type).*`), (m) => ({
    mistake: "missing-std", title: `"${m[1]}" needs std:: in front`,
    why: "The tools of the C++ library live in a space of names called std. Without it, the compiler looks only at the names of your own program.",
    fix: `Write std::${m[1]}. Also check that the right #include line is at the top.`,
  })],
  [new RegExp(`^no match for ${q}operator<${q} \\(operand types are ${q}std::ostream${q}`), () => ({
    mistake: "wrong-arrows", title: "One arrow is not enough", why: "A single < compares two values. To send something to std::cout, C++ wants two of them.", fix: "Write std::cout << value;",
  })],
  [new RegExp(`^${q}(?!count${q})(\\w+)${q} is not a member of ${q}std${q}; did you mean ${q}(cout|cin|string)${q}`), (m) => ({
    mistake: "undeclared-name", title: `There is no std::${m[1]}`,
    why: "Every letter counts, and upper and lower case letters are different for C++.", fix: `Did you mean std::${m[2]}?`,
  })],
  [new RegExp(`^expected ${q}\\}${q} at end of input`), () => ({
    mistake: "unbalanced-braces", title: "A closing brace } is missing",
    why: "Every { needs a matching }. The file ended while a block was still open.", fix: "Find the { without a partner, and add } where its block should end.",
  })],
  [new RegExp(`^expected declaration before ${q}\\}${q} token`), () => ({
    mistake: "unbalanced-braces", title: "This } has no partner",
    why: "Every } closes a block that a { opened. Here, no block is open any more.", fix: "Remove this }, or look for a { that is missing further up.",
  })],
  [/^extended character .* is not valid in an identifier/, () => ({
    mistake: "stray-character", title: "There is a character the compiler cannot read",
    why: "This often happens when code is copied from a document, which turns \" into curly quotes.", fix: "Delete the quotes or symbols on this line and type them again.",
  })],
  [/^character constant too long for its type/, () => ({
    mistake: "char-quotes", title: "A text needs double quotes",
    why: "Single quotes are for exactly one character. A longer text in single quotes becomes a strange number.", fix: "Use double quotes around the text: \"...\".",
  })],
  [/^unable to find string literal operator/, () => ({
    mistake: "quote-inside-text", title: "The text ends too early",
    why: "The second double quote ends the text, even if you meant it as a part of the text.", fix: "Write \\\" for a quote that should appear on the screen.",
  })],
  [new RegExp(`^${q}(\\w+)${q} is not a member of ${q}std${q}`), (m) => ({
    mistake: "missing-include", title: `The compiler does not know std::${m[1]} yet`,
    why: "Each part of the C++ library is described in a file that you must include. Or the name has a wrong letter.",
    fix: `Check the spelling. If it is right, add its #include line at the top, for example #include <${({ cout: "iostream", cin: "iostream", endl: "iostream", sort: "algorithm", accumulate: "numeric", setprecision: "iomanip", setw: "iomanip", fixed: "iostream", unique_ptr: "memory", ifstream: "fstream", ofstream: "fstream", ostringstream: "sstream", istringstream: "sstream", max_element: "algorithm", min_element: "algorithm", getline: "string", to_string: "string", stoi: "string", stod: "string", sqrt: "cmath", pow: "cmath", round: "cmath", ceil: "cmath", floor: "cmath", abs: "cmath", max: "algorithm", min: "algorithm", swap: "utility" } as Record<string, string>)[m[1]] ?? m[1]}>.`,
  })],
  [new RegExp(`^no match for ${q}operator>>${q}.*ostream`), () => ({
    mistake: "wrong-arrows", title: "The arrows after std::cout point the wrong way", why: "The arrows show where the data goes. For output it goes to the screen, so they point at std::cout.", fix: "Write std::cout << value;",
  })],
  [new RegExp(`^no match for ${q}operator<<${q}.*istream`), () => ({
    mistake: "wrong-arrows", title: "The arrows after std::cin point the wrong way", why: "The arrows show where the data goes. For input it goes from the keyboard to your variable.", fix: "Write std::cin >> name;",
  })],
  [new RegExp(`^no match for ${q}operator<<${q}.*ostream.*and ${q}(?:const )?(std::(?:vector|map|set|array|pair)|\\w+)`), (m) => ({
    mistake: "cannot-print", title: `std::cout does not know how to print ${m[1].startsWith("std::") ? `a whole ${m[1]}` : `a value of the type ${m[1]}`}`,
    why: "std::cout can print numbers and text. For a collection or for your own type, it cannot know what the result should look like.",
    fix: "Print the parts one by one: a loop for the items, or each member with its name.",
  })],
  [new RegExp(`^no match for ${q}operator[^’']+${q}.*const string`), () => ({
    mistake: "const-change", title: "This text is const, so it must not change", why: "The word const is a promise that nobody changes the value through this name.", fix: "Work on a copy, or remove const if changing it is really the job of this function.",
  })],
  [new RegExp(`^passing ${q}const .*${q} as ${q}this${q} argument discards qualifiers`), () => ({
    mistake: "const-change", title: "This value is const, but the function called here could change it", why: "A const object allows only functions that promise not to change it.", fix: "Write const after the parameter list of the member function, if it changes nothing. Otherwise do not make the object const.",
  })],
  [new RegExp(`^no match for ${q}operator(==|!=|<|>|<=|>=)${q} .*basic_ostream`), () => ({
    mistake: "print-comparison", title: "The comparison needs parentheses here", why: "<< is carried out before the comparison. So the program would print the first value and then compare std::cout itself.", fix: "Put the whole question into parentheses: std::cout << (wind > 60);",
  })],
  [/^expected primary-expression before .[<>=]. token/, () => ({
    mistake: "comparison-form", title: "This is not a complete comparison", why: "A comparison needs a value, one sign and another value. The signs => and =< do not exist, and > = with a space is two signs.", fix: "Write >= or <= without a space. After && or ||, write the name again: a > 1 && a < 10.",
  })],
  [/^expected .\(. before/, () => ({
    mistake: "missing-paren", title: "The question needs parentheses", why: "After if and switch, C++ expects an opening parenthesis.", fix: "Put the whole question into parentheses: if (wind > 60).",
  })],
  // Module "Talking to users" of the C++ course (cpptalking.tsx).
  [new RegExp(`^no match for ${q}operator>>${q} \\(operand types are .*istream.* and ${q}const char \\[\\d+\\]${q}`), () => ({
    mistake: "text-after-cin", title: "std::cin cannot read into a text in quotes", why: "After >> stands the variable that gets the value. A text in quotes is not a variable.", fix: "Print the question with std::cout first. After std::cin >>, write only names of variables. The program skips spaces and Enter by itself.",
  })],
  [new RegExp(`^no matching function for call to ${q}getline\\(`), () => ({
    mistake: "getline-order", title: "std::getline cannot work with these values", why: "It needs two things, in this order: where to read from, and the std::string that gets the line. It cannot read into a number.", fix: "Write std::getline(std::cin, text); where text is a std::string.",
  })],
  [new RegExp(`^no match for ${q}operator`), () => ({
    mistake: "types-do-not-fit", title: "This sign does not work with these two types", why: "Each sign, such as + or ==, works only for certain types. Here, the two sides do not fit together.", fix: "Look up the type of each side. To join a number to text, use std::to_string(number).",
  })],
  [new RegExp(`^invalid operands of types ${q}const char.*operator\\+`), () => ({
    mistake: "join-plain-text", title: "Two texts in quotes cannot be joined with +", why: "A text in quotes is a simple row of characters, not yet a std::string. At least one side of the + must be a std::string.", fix: "Put one text into a std::string first, or print both with <<.",
  })],
  [new RegExp(`^invalid conversion from ${q}const char\\*${q} to ${q}(int|char)${q}`), (m) => ({
    mistake: "text-as-number", title: m[1] === "int" ? "This is text, but a number belongs here" : "This is text, but a single character belongs here", why: "Double quotes always make text, even around one digit or one letter.", fix: m[1] === "int" ? 'Remove the quotes. To turn text into a number, use std::stoi(text).' : "Use single quotes for one character: 'A'.",
  })],
  // Module "Storing data" of the C++ course (cppvalues.tsx).
  [new RegExp(`^conversion from ${q}char${q} to non-scalar type ${q}std::string`), () => ({
    mistake: "char-quotes", title: "This is a single character, but text belongs here", why: "Single quotes make one char. A std::string is made from text in double quotes, even if the text has only one letter.", fix: 'Change the single quotes to double quotes: "A".',
  })],
  [new RegExp(`^redeclaration of ${q}[^’']*?(\\w+)${q}`), (m) => ({
    mistake: "declared-twice", title: `"${m[1]}" was already created`, why: "A type in front of a name creates a new variable. Two variables with one name in the same block are not allowed.", fix: `To change the value, leave out the type: ${m[1]} = ...;`,
  })],
  [new RegExp(`^uninitialized ${q}const (?:.* )?(\\w+)${q}`), (m) => ({
    mistake: "const-no-value", title: `"${m[1]}" is const, but it has no value`, why: "A const variable cannot be changed later. So its first value is also its last chance to get one.", fix: `Give it a value where it is created: const int ${m[1]} = ...;`,
  })],
  [new RegExp(`^declaration of ${q}auto (\\w+)${q} has no initializer`), (m) => ({
    mistake: "auto-no-value", title: `auto cannot find a type for "${m[1]}"`, why: "auto takes the type from the first value. Here there is no value, so there is nothing to take it from.", fix: `Give it a value at once: auto ${m[1]} = ...; or write the type yourself.`,
  })],
  [new RegExp(`^expected initializer before`), () => ({
    mistake: "declaration-form", title: "Something is wrong right after the name", why: "After the type comes one name, and then =, { or ;. A space or a minus inside the name breaks this, and so does a missing ; at the end of the line above.", fix: "Write the name as one word, such as max_guests, and check the end of this line and of the line above.",
  })],
  [/^expected unqualified-id before numeric constant/, () => ({
    mistake: "number-form", title: "There is a digit where a name belongs", why: "A name must not begin with a digit. And a decimal comma, as in 2,5, looks to C++ like the start of a second name.", fix: "Begin the name with a letter. Write decimals with a point: 2.5.",
  })],
  [/^invalid digit "\d" in octal constant/, () => ({
    mistake: "leading-zero", title: "This whole number begins with a 0", why: "A 0 at the front tells C++ to count in eights, and there the digits 8 and 9 do not exist.", fix: "Remove the 0 at the front. If the zeros matter, as in a phone number, store it as text.",
  })],
  [new RegExp(`^conversion from ${q}(?:int|double|char)${q} to non-scalar type ${q}std::string`), () => ({
    mistake: "number-as-text", title: "This is a number, but text belongs here", why: "A std::string is not filled from a number by itself.", fix: 'Use std::to_string(number), or put double quotes around it: "5". Single quotes do not make a text.',
  })],
  [new RegExp(`^cannot convert ${q}std::(?:__cxx11::)?(?:string|basic_string).*to ${q}(int|double)${q}`), (m) => ({
    mistake: "text-as-number", title: "This is text, but a number belongs here", why: "Even if the text consists of digits, C++ does not turn a std::string into a number by itself.", fix: `Say that you want it: ${m[1] === "int" ? "std::stoi(text)" : "std::stod(text)"}.`,
  })],
  [new RegExp(`^invalid operands of types ${q}(?:int|double|float)${q} and ${q}(?:int|double|float)${q} to binary ${q}operator%${q}`), () => ({
    mistake: "modulo-needs-int", title: "% works only with whole numbers", why: "% gives what is left after a whole-number division. At least one of the two values here has a decimal point.", fix: "Use whole-number types on both sides, for example grams or cents in an int.",
  })],
  [new RegExp(`^no matching function for call to ${q}(max|min)\\((?:const )?\\w+&?, (?:const )?\\w+&?\\)`), (m) => ({
    mistake: "two-types-in-max", title: `std::${m[1]} needs two values of the same type`, why: "Here, the two values have different types, such as int and double. The compiler does not choose one of them for you.", fix: "Give both the same type, for example 3.0 and 2.5, or convert one with static_cast<double>(value).",
  })],
  [new RegExp(`^no matching function for call to ${q}(\\w+)\\(`), (m) => ({
    mistake: "no-matching-function", title: `No function called "${m[1]}" fits this call`,
    why: "There is a function with this name, but none that takes this number of values with these types.",
    fix: `Compare the call with the first line of every "${m[1]}": how many values, and which types?`,
  })],
  [new RegExp(`^use of deleted function ${q}std::unique_ptr`), () => ({
    mistake: "copy-owner", title: "A std::unique_ptr cannot be copied", why: "It is the only owner of its object. A copy would make two owners, and both would destroy the object.", fix: "Hand it over with std::move(name), or pass a reference if the function only looks at the object.",
  })],
  [new RegExp(`^use of deleted function ${q}([^’']+)`), () => ({
    mistake: "deleted-function", title: "This is not allowed for this type", why: "The class forbids it, or one of its members cannot do it. Often it is a copy that is not possible.", fix: "Pass a reference instead of a copy, or use std::move if the old object is no longer needed.",
  })],
  [new RegExp(`^(?:cannot declare variable|cannot allocate an object of abstract|invalid new-expression of abstract).*?${q}(\\w+)${q}$`), (m) => ({
    mistake: "abstract-object", title: `"${m[1]}" is abstract, so there can be no object of it`, why: "It has at least one function with = 0: a promise without a body. Only a class that keeps every promise can have objects.", fix: "Make an object of a class that inherits from it, and check that this class writes all of these functions, with const where it is needed.",
  })],
  [/marked .override., but does not override/, () => ({
    mistake: "not-an-override", title: "This function does not replace one of the base class", why: "The name, the parameters and const must be exactly the same, and the function of the base class must be virtual.", fix: "Compare both lines word by word. Very often const is missing at the end.",
  })],
  [new RegExp(`^no matching function for call to ${q}(?:std::)?(\\w+)(?:<.*>)?::\\1\\(`), (m) => ({
    mistake: "no-constructor", title: `"${m[1]}" cannot be made from these values`, why: "Every object is made by a constructor, and none of them takes exactly these values. When a class has a constructor of its own, an empty object is possible only if one takes no values.", fix: "Look at the constructors of the class and give the values they ask for.",
  })],
  [new RegExp(`^${q}class std::(?:unique|shared)_ptr<.*has no member named ${q}(\\w+)`), (m) => ({
    mistake: "needs-arrow", title: `"${m[1]}" belongs to the object, not to the pointer`, why: "A dot asks the pointer itself. An arrow goes to the object that it points to.", fix: `Write -> instead of the dot: name->${m[1]}.`,
  })],
  [/^narrowing conversion of/, () => ({
    mistake: "narrowing", title: "This value does not fit into the type without a loss", why: "With { }, C++ refuses to cut off a part of a value silently. For example, 2.5 does not fit into an int.", fix: "Use a type that can hold the value, or say that the loss is wanted: static_cast<int>(value).",
  })],
  [new RegExp(`${q}(.+)${q} is private within this context`), (m) => ({
    mistake: "private-member", title: `"${m[1].split("::").at(-1)}" is private`, why: "Only the functions of the class itself may use its private members. This protects the rules of the class.", fix: "Use a public function of the class. Do not make the member public only to silence this message.",
  })],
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
    why: "Each line // file: name.c starts a new file, and every .c file is compiled. In Python the mark is # file: name.py, and the program starts in main.py. Each name may appear only once.",
    fix: "Check the lines that name the files. Give every file its own name, and keep the file in which the program starts.",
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
    fix: "Add : and the value for the other case. If this line begins with case, write a colon in place of the semicolon: case 1:",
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

/** The same messages of the linker and the compiler, in the words of the C++ course. Only for .cpp and .hpp files. */
const cppFileRules: Rule[] = [
  [new RegExp(`^(?:redefinition|multiple definition) of ${q}(?:struct|enum class|enum|class) (\\w+)${q}`), (m) => ({
    mistake: "type-twice", title: `${m[1]} is defined twice in the same source file`,
    why: "The text of a header was probably pasted into this file two times: once directly, and once through another header.",
    fix: "Write #pragma once as the first line of the header.",
  })],
  [new RegExp(`^multiple definition of ${q}main${q}`), () => ({
    mistake: "defined-twice", title: "This program has two main functions",
    why: "Two of the .cpp files contain a main. A program has only one beginning, so the linker does not know where to start.",
    fix: "Keep one main. Move the functions that others need into a file of their own.",
  })],
  [new RegExp(`^multiple definition of ${q}([^'’]+)`), (m) => ({
    mistake: "defined-twice", title: `The linker has found two definitions of ${m[1]}`,
    why: "Each .cpp file was compiled alone, and each one was fine. When the linker joined them, the same name was there twice. Often, the definition stands in a header that several .cpp files include.",
    fix: "Keep the definition in one .cpp file and only the declaration in the header. For a short function, you can write inline in front of it and leave it in the header.",
  })],
  [new RegExp(`^undefined reference to ${q}(?!main)([^'’]+)`), (m) => ({
    mistake: "missing-definition", title: `Nobody has written ${m[1]}`,
    why: "The declaration promised this function, so the compiler was content. The linker has searched all files for exactly this name with exactly these types, and found no body.",
    fix: "Look at the definition: is it there? Does it have the same name, the same types and the same namespace as the declaration?",
  })],
];

/**
 * rustc's messages, in the words of the Rust course. A Rust diagnostic carries its error code (E0382),
 * the name of its warning (unused_variables) or "rustc" in `option`; gcc's options all begin with -W.
 */
const rustRules: Rule[] = [
  [/^closure may outlive the current function/, () => ({
    mistake: "needs-move", title: "The thread may run longer than the function that started it",
    why: "A spawned thread can still be running after the function has ended. If the closure only borrows a local value, that value could be gone by then.",
    fix: "Write move before the closure, so that it takes its own copy or the value itself: thread::spawn(move || ...).",
  })],
  [/cannot be sent between threads safely/, () => ({
    mistake: "not-send", title: "This type may not travel to another thread",
    why: "Some types, such as Rc, count their owners in a way that is not safe when two threads use it at once. Rust marks them as not Send.",
    fix: "Use the thread-safe twin: Arc instead of Rc, Mutex instead of RefCell.",
  })],
  [/cannot be shared between threads safely/, () => ({
    mistake: "not-sync", title: "Two threads may not look at this type at the same time",
    why: "Types such as Cell and RefCell change inside without any lock. Two threads doing that together would break each other.",
    fix: "Use a Mutex, an RwLock or an atomic type, which are made for sharing between threads.",
  })],
  [/^recursive type `[^`]+` has infinite size/, () => ({
    mistake: "infinite-size", title: "This type would contain itself, so it could never end",
    why: "A struct or enum that holds a value of its own type inside itself needs an endless amount of space.",
    fix: "Put the inner one behind a Box (Box<Type>) or a reference. A Box has a fixed size: it is only an address.",
  })],
  [/^cannot (?:borrow data in an `Rc` as mutable|assign to data in an `Rc`)/, () => ({
    mistake: "rc-no-mutate", title: "A value inside an Rc cannot be changed directly",
    why: "An Rc is shared by many owners, and shared values may only be read. Changing one would surprise the others.",
    fix: "Put the value in a RefCell: Rc<RefCell<T>>, and change it with .borrow_mut().",
  })],
  [/^explicit use of destructor method/, () => ({
    mistake: "explicit-drop", title: "You cannot call .drop() yourself",
    why: "Rust calls drop() by itself, once, when the value goes away. A second call by hand would clean up twice.",
    fix: "To end a value early, write drop(value) (the function from the standard library), not value.drop().",
  })],
  [/^`[^`]+` is not an iterator/, () => ({
    mistake: "not-iterator", title: "This type cannot be used in a for loop yet",
    why: "A for loop needs a type that can give its items one by one: it must implement Iterator, or turn into one.",
    fix: "Implement Iterator (with fn next) for it, or loop over a field that is already a Vec or a slice.",
  })],
  [/^`if` and `else` have incompatible types/, () => ({
    mistake: "if-else-types", title: "Both branches of the if must give the same type",
    why: "When an if is used as a value, Rust must know one type for the result. The two branches give different ones.",
    fix: "Make both branches give the same type, for example both numbers, or convert one of them.",
  })],
  [/requires unsafe (?:function or )?block/, () => ({
    mistake: "needs-unsafe", title: "This step is allowed only inside an unsafe block",
    why: "Some steps, such as calling an unsafe function or reading a raw pointer, are promises that only you can check. Rust wants you to mark them.",
    fix: "Write unsafe { ... } around the step, and add a comment that says why it is safe.",
  })],
  [/^missing lifetime specifier/, () => ({
    mistake: "missing-lifetime", title: "Rust cannot tell how long this borrow lasts",
    why: "A function or struct that holds or returns a borrow must say which value the borrow comes from. With two or more places to borrow from, Rust cannot guess.",
    fix: "Add a lifetime name, such as <'a>, and write &'a on the borrows that belong together.",
  })],
  [new RegExp(`^${q}?([^'’\`]+)${q} does not live long enough`), (m) => ({
    mistake: "does-not-live-long-enough", title: `${m[1]} ends before the borrow of it is finished`,
    why: `${m[1]} is dropped at the closing brace of its block. A borrow of it that is used after that point would point at nothing.`,
    fix: "Move the value out to a longer block, or finish with the borrow before the block ends.",
  })],
  [/^cannot return (?:reference to|value referencing) (?:local variable|temporary value|function parameter)/, () => ({
    mistake: "return-local-borrow", title: "A borrow of a local value cannot leave the function",
    why: "Local values are dropped when the function ends. A borrow of one would point at nothing in the caller.",
    fix: "Return the value itself (for example a String instead of a &str), or borrow from something the caller owns.",
  })],
  [/^type annotations needed/, () => ({
    mistake: "needs-type", title: "Rust cannot tell which type you want here",
    why: "Some calls, such as collect() or parse(), can produce many types. Nothing in the line says which one you mean.",
    fix: "Name the type: let x: Vec<i32> = ..., or write collect::<Vec<i32>>().",
  })],
  [new RegExp(`^cannot assign to ${q}?([^'’\`]+)${q}?, which is behind a ${q}?&${q}? reference`), (m) => ({
    mistake: "assign-behind-ref", title: `${m[1]} is behind a reference that only reads`,
    why: "A & reference lets you look, not change. To change the value you need a &mut reference.",
    fix: "Ask for &mut in the signature and pass &mut at the call.",
  })],
  [/^non-exhaustive patterns/, () => ({
    mistake: "non-exhaustive", title: "Your match does not cover every case",
    why: "Rust makes sure that every possible value has an arm. One or more cases here would have no answer.",
    fix: "Add the missing arms, or a last arm with _ => ... for all the rest.",
  })],
  [new RegExp(`^${q}?([^'’\`]+)${q}? doesn${q}t implement ${q}?(?:std::fmt::)?Debug`), (m) => ({
    mistake: "no-debug", title: `${m[1]} cannot be printed with {:?} yet`,
    why: "{:?} needs the type to know how to show itself for debugging. Your own types do not, until you say so.",
    fix: "Write #[derive(Debug)] above the struct or enum.",
  })],
  [/^the `\?` operator can only be used/, () => ({
    mistake: "question-mark-place", title: "? can only be used where the function can return the error",
    why: "? hands an error to the caller. A function that returns nothing, such as main without a Result, has nobody to hand it to.",
    fix: "Change the return type to Result<(), Box<dyn std::error::Error>> (or Option), and end with Ok(()).",
  })],
  [/^`\?` couldn.t convert the error/, () => ({
    mistake: "question-mark-convert", title: "? cannot turn this error into the error type of your function",
    why: "? converts the error with From. No conversion is written from this error type to yours.",
    fix: "Implement From<TheOtherError> for your error type, or use .map_err(...) before the ?.",
  })],
  [new RegExp(`^binary operation ${q}?([^'’\`]+)${q}? cannot be applied to type`), (m) => ({
    mistake: "no-operator", title: `${m[1]} does not work on this type yet`,
    why: "Operators such as == and < are traits. A type that has not got the trait cannot be used with them.",
    fix: "Add #[derive(PartialEq)] for ==, or #[derive(PartialOrd)] for < and >, or write the impl yourself.",
  })],
  [/^(?:function|struct|field|method|constant|module|enum) `[^`]+` (?:of struct `[^`]+` )?is private/, () => ({
    mistake: "private-item", title: "This item is private",
    why: "In Rust everything in a module is private unless you write pub. Code outside the module cannot use it.",
    fix: "Write pub in front of the item (and in front of each field that others must read or set).",
  })],
  [/^file not found for module/, () => ({
    mistake: "module-file-missing", title: "The file for this module is missing",
    why: "mod name; tells Rust to read name.rs (or name/mod.rs) next to this file. Rust found neither.",
    fix: "Create the file with that exact name, or write the module body in braces.",
  })],
  [/^failed to resolve: (?:use of undeclared (?:crate or )?module|could not find|unresolved import)/, () => ({
    mistake: "unknown-module", title: "Rust does not know this module or crate",
    why: "A path such as a::b only works if a is a module you declared with mod, or a crate that is available.",
    fix: "Check the spelling, declare the module with mod, and add a use line if the path is long.",
  })],
  [/^no field `[^`]+` on type/, () => ({
    mistake: "no-field", title: "This type has no field with that name",
    why: "A field name must be exactly as written in the struct. A type parameter T has no fields at all.",
    fix: "Check the spelling, or use a method of a trait that gives you the value.",
  })],
  [/^the trait `[^`]+` is not dyn compatible|cannot be made into an object/, () => ({
    mistake: "not-dyn", title: "This trait cannot be used as dyn Trait",
    why: "dyn Trait needs every method to work without knowing the real type. Methods that return Self or are generic cannot do that.",
    fix: "Remove or change those methods, or use generics instead of dyn.",
  })],
  [/^(?:the trait bound `[^`]+` is not satisfied|can.t compare `[^`]+` with `[^`]+`|the trait `[^`]+` is not implemented for)/, () => ({
    mistake: "trait-missing", title: "This type does not have the ability that is asked for here",
    why: "A function with a bound such as T: Display, or a call such as sort() or ==, only accepts types that have that trait. This one does not.",
    fix: "Derive or implement the trait for your type. Numbers like f64 have no full ordering: sort them with sort_by and partial_cmp.",
  })],
  [new RegExp(`^(?:borrow|use) of moved value: ${q}([^'’\`]+)`), (m) => ({
    mistake: "use-after-move", title: `${m[1]} has moved away`,
    why: `A String or a Vec has exactly one owner. When you wrote let other = ${m[1]}, or passed ${m[1]} to a function, the value moved there. The old name is empty now, so Rust does not let you use it.`,
    fix: `Use the new owner instead. If you really need two, write ${m[1]}.clone(). If a function only needs to look, pass &${m[1]}.`,
  })],
  [new RegExp(`^cannot borrow ${q}([^'’\`]+)${q} as mutable more than once`), (m) => ({
    mistake: "two-mutable-borrows", title: `${m[1]} is lent out for changing twice at the same time`,
    why: "A &mut is a promise: while it is in use, nobody else may touch the value. Two of them at once would break that promise.",
    fix: "Finish with the first &mut before you make the second one. Often it helps to put the first use in its own block { }.",
  })],
  [new RegExp(`^cannot borrow ${q}([^'’\`]+)${q} as (?:im)?mutable because it is also borrowed as (?:im)?mutable`), (m) => ({
    mistake: "borrow-conflict", title: `${m[1]} is being read and changed at the same time`,
    why: `Somewhere, a & of ${m[1]} is still in use, and here you want to change it. While someone reads, nobody may write: the reader could see a half-finished change.`,
    fix: "Use the reading borrow for the last time before you change the value. Or copy out what you need first, for example a number.",
  })],
  [new RegExp(`^cannot borrow ${q}([^'’\`]+)${q} as mutable, as it is not declared as mutable`), (m) => ({
    mistake: "not-mutable", title: `${m[1]} may not change`,
    why: `In Rust, a variable cannot change unless you say so. push, clear and read_line change the value, so ${m[1]} must allow it.`,
    fix: `Write let mut ${m[1]} where it is made.`,
  })],
  [new RegExp(`^cannot assign twice to immutable variable ${q}([^'’\`]+)`), (m) => ({
    mistake: "immutable-assign", title: `${m[1]} cannot get a new value`,
    why: "In Rust, a variable keeps its first value unless you say otherwise. That makes programs easier to read: a value without mut never changes.",
    fix: `Write let mut ${m[1]} where it is made, if it really has to change.`,
  })],
  [new RegExp(`^used binding ${q}([^'’\`]+)${q} (?:is|isn't) (?:possibly-)?(?:un)?initialized`), (m) => ({
    mistake: "no-value", title: `${m[1]} has no value yet`,
    why: "Rust never lets a program read a variable that has no value. On at least one path through the code, nothing was stored in it.",
    fix: "Give it a value where you make it, or in every branch of the if.",
  })],
  [/^mismatched types(?: \(expected ([^,]+), found (.+)\))?/, (m) => ({
    mistake: "mismatched-types", title: m[1] ? `Rust expected ${m[1].replace(/`/g, "")} here, but found ${m[2].replace(/`/g, "")}` : "The types do not fit",
    why: "Every value in Rust has a type, such as i32 for whole numbers, f64 for decimals, String or &str for text. Rust never changes one type into another by itself.",
    fix: "Make both sides the same type. Text becomes a number with .parse(), a number becomes text with .to_string(), and 'as f64' turns a whole number into a decimal.",
  })],
  [/^(?:expected function, found macro `(\w+)`|cannot find function `(println|print|eprintln|format|vec|panic|assert|assert_eq|write|writeln)` in this scope)/, (m) => ({
    mistake: "macro-needs-bang", title: `${m[1] ?? m[2]} needs a ! after its name`,
    why: `${m[1] ?? m[2]} is a macro, not a function. Macros are written with ! so that you can tell them apart.`,
    fix: `Write ${m[1] ?? m[2]}!( ... ).`,
  })],
  [new RegExp(`^cannot find (?:value|function|macro) ${q}([^'’\`]+)${q} in this scope`), (m) => ({
    mistake: "unknown-name", title: `Rust does not know the name ${m[1]}`,
    why: "A name exists only after a let, a fn or a use has made it, and only inside its own block { }. Capital and small letters are different, and text needs double quotes.",
    fix: "Check the spelling, the quotes, and that the let comes before this line in the same block or one around it.",
  })],
  [new RegExp(`^cannot find type ${q}([^'’\`]+)${q} in this scope`), (m) => ({
    mistake: "unknown-name", title: `Rust does not know the type ${m[1]}`,
    why: "A type exists only when a struct or an enum defines it, or a use line brings it in. Capital letters count.",
    fix: "Check the spelling. Types from the standard library may need a use line, such as use std::collections::HashMap;.",
  })],
  [new RegExp(`^(?:no (?:method|field) named ${q}([^'’\`]+)${q} (?:found|on type)|can't call method ${q}([^'’\`]+)${q})`), (m) => ({
    mistake: "no-method", title: `This value has no ${m[1] ?? m[2]}`,
    why: "Each type has its own methods and fields. The value here is of a type that does not have this one. Perhaps it is spelled differently, or the value is not the type you think.",
    fix: "Check the spelling. Then check the type of the value: hover over it in your head, or write let x: i32 = ... to see what Rust says.",
  })],
  [new RegExp(`^${q}([^'’\`]+)${q} doesn't implement ${q}(?:std::fmt::)?Display${q}`), (m) => ({
    mistake: "cannot-print", title: `${m[1]} cannot be printed with {}`,
    why: "{} prints a value for people. Rust knows how for numbers and text, but not for your own types or for a whole Vec.",
    fix: "Use {:?} to print it for programmers, and add #[derive(Debug)] above your own struct. Or print its fields one by one.",
  })],
  [new RegExp(`^cannot (?:add|subtract|multiply|divide) ${q}([^'’\`]+)${q} (?:to|from|by) ${q}([^'’\`]+)${q}`), (m) => ({
    mistake: "mismatched-types", title: `Rust cannot calculate with ${m[2]} and ${m[1]} together`,
    why: "Both sides of + - * / must have the same type. Rust does not mix whole numbers, decimals and text by itself.",
    fix: "Turn one side into the type of the other: 'as f64' for a decimal, .parse() for text. To join texts, use format!(\"{}{}\", a, b).",
  })],
  [/^this function takes (\d+) arguments? but (\d+) arguments? (?:was|were) supplied/, (m) => ({
    mistake: "wrong-arguments", title: `The function needs ${m[1]} value${m[1] === "1" ? "" : "s"}, but got ${m[2]}`,
    why: "A function lists its parameters between the brackets after fn. Each call must give exactly that many values, in the same order.",
    fix: "Look at the fn line of the function, and give one value for each parameter.",
  })],
  [/^(?:this arithmetic operation will overflow|attempt to compute .* which would overflow)/, () => ({
    mistake: "overflow", title: "This calculation goes past the limit of its type",
    why: "Each number type has a smallest and a largest value: a u8 holds 0 to 255, an i32 about plus or minus 2 billion. Rust saw before the run that this result cannot fit.",
    fix: "Use a bigger type, such as i64 or u32, or check the numbers first.",
  })],
  [/^this operation will panic at runtime/, () => ({
    mistake: "divide-by-zero", title: "This line would stop the program",
    why: "Rust could see before the run that this always fails: a division by zero, or a position past the end of an array.",
    fix: "Check the number you divide by, or the position, and the size of the array.",
  })],
  [/^(?:character literal may only contain one codepoint|unterminated character literal|prefix `\w+` is unknown)/, () => ({
    mistake: "char-quotes", title: "Text needs double quotes",
    why: "In Rust, single quotes hold exactly one character, such as 'A'. A text of several letters goes between double quotes: \"Open\".",
    fix: "Write the text between double quotes \" \".",
  })],
  [/^`main` function not found/, () => ({
    mistake: "no-main", title: "The program has no main",
    why: "Every Rust program begins at the function called main. Without it, Rust does not know where to start. Capital letters count: Main is a different name.",
    fix: "Write fn main() { ... } around the lines that should run first.",
  })],
  [/^format argument must be a string literal/, () => ({
    mistake: "format-needs-text", title: "println! needs a text in quotes first",
    why: "The first thing inside println!( ) is always a text in double quotes. A number or a calculation can only come after it, and the text says where it goes with {}.",
    fix: "Write println!(\"{}\", 8 + 4); or put the words into quotes.",
  })],
  [/^(?:unterminated double quote string)/, () => ({
    mistake: "unclosed-quote", title: "A quote is not closed",
    why: "Text begins with \" and must end with \". Rust read on to the end of the file and did not find the end.",
    fix: "Find where the text should end, and close the quote there.",
  })],
  [/^(?:expected `;`|expected one of .*`;`)/, () => ({
    mistake: "missing-semicolon", title: "A semicolon is missing at the end of this line",
    why: "In Rust, a statement such as let x = 5 or println!(...) ends with ;. Without it, Rust reads on into the next line, and the two lines make no sense together.",
    fix: "Write ; at the end of this line.",
  })],
  [/^(?:this file contains an unclosed delimiter|unexpected closing delimiter|mismatched closing delimiter)/, () => ({
    mistake: "unclosed-brace", title: "The brackets do not pair up",
    why: "Every { needs a }, every ( a ) and every [ a ]. One of them is missing or there is one too many.",
    fix: "Go through the code from the top and pair the brackets. Lines inside a block are indented, so a line in the wrong place stands out.",
  })],
  [/^(?:expected (?:expression|item|pattern|identifier|type|one of)|unexpected token|expected .*, found)/, () => ({
    mistake: "unexpected-token", title: "Rust could not read this line",
    why: "Something stands where Rust does not expect it: often a missing comma or bracket, or a word that is misspelled.",
    fix: "Compare this line with a line that works. Check the line above it too.",
  })],
  [new RegExp(`^unused variable: ${q}([^'’\`]+)`), (m) => ({
    mistake: "unused-variable", title: `${m[1]} is never used`,
    why: "The program makes this variable, and then never reads it. Often that is a typing mistake, or a line that is not finished.",
    fix: `Use it, or remove it. If you keep it on purpose, call it _${m[1]}.`,
  })],
  [/^variable does not need to be mutable/, () => ({
    mistake: "unneeded-mut", title: "This variable never changes",
    why: "It was made with let mut, but nothing gives it a new value. Without mut, the reader knows at once that it stays the same.",
    fix: "Remove the word mut.",
  })],
];

export function explainDiagnostic(d: Diagnostic): Explanation | null {
  if (d.severity === "note") return null;
  if (d.option && !d.option.startsWith("-")) {
    for (const [pattern, make] of rustRules) {
      const m = d.message.match(pattern);
      if (m) return { ...make(m), line: d.line, severity: d.severity, original: d.message };
    }
  }
  for (const [pattern, make] of /pp$/.test(d.file ?? "") ? cppFileRules : []) {
    const m = d.message.match(pattern);
    if (m) return { ...make(m), line: d.line, severity: d.severity, original: d.message };
  }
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
  [/^StopIteration/, { mistake: "no-next-item", title: "There was no next item", why: "next() asked an iterator that has nothing left to give. A used-up iterator stays used up.", fix: "Use a for loop, or give next() a second value to return instead: next(items, None)." }],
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
  [/^SyntaxError: expected 'except' or 'finally' block/, { mistake: "try-alone", title: "A try needs an except or a finally", why: "try alone does not say what should happen after an error. Another line came before Python found an except or a finally.", fix: "Write except with the kind of error directly below the try block, starting as far left as try." }],
  [/^SyntaxError: default 'except:' must be last/, { mistake: "except-order", title: "The except without a type must be the last one", why: "It takes every error, so an except below it could never run.", fix: "Name the kinds of error that you expect, or move this except to the end." }],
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
  [/^TypeError: \w+\.\w+\(\) takes [01] positional arguments? but \d+ (was|were) given/, { mistake: "missing-self", title: "The method got one value more than it has parameters", why: "In object.method(5), Python also passes the object itself, as the first value. The method needs a parameter for it, and one for every value in the parentheses.", fix: "Look at the def line of the method: self comes first, then one name for each value of the call." }],
  [/^TypeError: \w+\(\) takes no arguments/, { mistake: "no-init", title: "This class cannot take values", why: "The class has no __init__ method, so it does not know what to do with the values in the parentheses. Often the name is only misspelled.", fix: "Write def __init__(self, ...) with two underscores on each side, inside the class." }],
  [/^TypeError: .*(missing \d+ required|takes .* positional argument|unexpected keyword)/, { mistake: "wrong-arguments", title: "The function got the wrong number of values", why: "The call must give one value for every parameter of the function that has no standard value.", fix: "Compare the call with the first line of the function." }],
  [/^TypeError: .*got multiple values for argument/, { mistake: "double-argument", title: "One parameter got two values", why: "It got one value by its place in the call, and another one by its name.", fix: "Remove one of the two. The message names the parameter." }],
  [/^TypeError: '(str|tuple)' object does not support item assignment/, { mistake: "immutable", title: "This value cannot be changed in place", why: "A text or a tuple never changes after it was made.", fix: "Build a new text, or use a list if single items must change." }],
  [/^TypeError: '\w+' is an invalid keyword argument/, { mistake: "unknown-setting", title: "The function has no setting with this name", why: "Settings such as sep and end work only when they are spelled exactly right, in small letters.", fix: "Compare the name in the message with the correct one. For print, the common ones are sep and end." }],
  [/^TypeError: '\w+' object is not callable/, { mistake: "not-a-function", title: "This is not a function", why: "Parentheses after a name mean: call it. But the name holds an ordinary value. Perhaps the program gave the name of a function a new value.", fix: "Remove the parentheses, or give your variable another name." }],
  [/^TypeError: '\w+' object is not (subscriptable|iterable)/, { mistake: "not-a-list", title: "This value has no items", why: "Square brackets and for need something with several items, such as a list, a text or a dictionary.", fix: "Check what the name really holds, for example with print(type(name))." }],
  [/^TypeError: unhashable type/, { mistake: "unhashable", title: "This value cannot be a key", why: "The keys of a dictionary and the items of a set must be values that never change. A list, a dictionary or a set can change.", fix: "Use a text, a number or a tuple as the key. For two values together, write (a, b) and not [a, b]." }],
  [/^TypeError: (Object of type \w+ is not JSON serializable|keys must be str, int)/, { mistake: "not-json", title: "JSON cannot hold this kind of value", why: "JSON knows only objects with text keys, lists, texts, numbers, true, false and null. A set, a date or a file is none of these.", fix: "Turn the value into one of them first, for example sorted(my_set) or str(my_date)." }],
  [/^TypeError: exceptions must derive from BaseException/, { mistake: "raise-text", title: "Only an exception can be raised", why: "After raise stands something that is not an exception, for example a plain text.", fix: "Put the text into an exception: raise ValueError(\"...\")." }],
  [/^TypeError: Can't instantiate abstract class/, { mistake: "abstract-object", title: "This class is abstract, so there can be no object of it", why: "It still has a method marked with @abstractmethod that no class has written. The message names what is missing.", fix: "Write the named method in your class, with exactly this name." }],
  [/^TypeError/, { mistake: "wrong-type", title: "This kind of value does not fit here", why: "The operation needs another type of value.", fix: "Read the types in the message, and check what the names on this line really hold." }],
  [/^AttributeError: can't set attribute/, { mistake: "read-only", title: "This attribute can only be read", why: "It is a property without a setter. Its value is worked out from other attributes, so there is nothing to store.", fix: "Change the attributes it is worked out from, usually with a method. Or write a setter, if a change makes sense." }],
  [/^FrozenInstanceError/, { mistake: "frozen-object", title: "This object must not be changed", why: "Its class is a dataclass with frozen=True. Such an object keeps the values it was made with.", fix: "Make a new object with the new value, for example with replace from the module dataclasses." }],
  [/^AttributeError: 'NoneType'/, { mistake: "none-value", title: "The value is None, which means \"nothing\"", why: "Some functions, such as .sort() and .append(), change a list and return None. If you store what they return, you lose the list.", fix: "Find the line that gave this name its value. Do not write x = x.sort(). Write x.sort() alone." }],
  [/^AttributeError: (partially initialized )?module /, { mistake: "module-attribute", title: "The module has nothing with this name", why: "Either the name after the dot is misspelled, or Python found another file with the name of the module. A file of your own called random.py or csv.py is found before the module of Python.", fix: "Check the spelling after the dot. Then look for a file of your own with the same name as the module, and rename it." }],
  [/^AttributeError/, { mistake: "no-such-method", title: "This value cannot do that", why: "What stands after the dot must exist for this type of value. A list has .append, a text does not.", fix: "Check the spelling after the dot, and check the type of the value." }],
  [/^ValueError: mutable default/, { mistake: "mutable-default", title: "This start value would be shared by all objects", why: "A list, dictionary or set after = would exist only once, and every object would use the same one. A dataclass refuses this.", fix: "Write field(default_factory=list) instead of []. Then every object gets a new list." }],
  [/^ValueError: invalid literal for int|^ValueError: could not convert/, { mistake: "bad-number", title: "This text is not a number", why: "int(\"12\") works, int(\"abc\") and int(\"\") do not. int(\"2.5\") does not work either, because 2.5 is not a whole number.", fix: "Look at the text in the message. Check the input before you convert it." }],
  [/^ValueError: .*unpack/, { mistake: "unpack", title: "The number of names and values is different", why: "a, b = ... needs exactly two values on the right.", fix: "Count the names on the left and the values on the right." }],
  [/^ValueError: I\/O operation on closed file/, { mistake: "closed-file", title: "The file is already closed", why: "At the end of a with block, Python closes the file. After that, nobody can read from it or write to it.", fix: "Move this line into the with block, or keep what you need in a variable while the file is open." }],
  [/^ValueError: Unknown format code/, { mistake: "format-code", title: "This format does not fit the kind of value", why: "What stands after the colon in {...} must suit the type. For example, .2f works for numbers but not for text, even if the text looks like a number.", fix: "Check where the value comes from. If it came from input(), convert it with int(...) or float(...) first." }],
  [/^ValueError/, { mistake: "bad-value", title: "The value has the right type but makes no sense here", why: "The function cannot work with this value.", fix: "Read the message, and look at the value that the program really received." }],
  [/^EOFError/, { mistake: "no-input", title: "The program asked for input, but there was none left", why: "Every input() needs a line to read.", fix: "Type enough lines in the Input box before you run, or check how often input() is called." }],
  [/^RecursionError/, { mistake: "endless-recursion", title: "The function called itself too many times", why: "Each call waits for the next one, and Python stops at about 1000 calls.", fix: "Find the case in which the function must not call itself. Does every call come closer to it?" }],
  [/^ImportError: .*partially initialized module/, { mistake: "circular-import", title: "Two files import each other", why: "The first file was not finished when the second one wanted a name from it. So this name did not exist yet.", fix: "Move what both files need into a third file, and import it from there." }],
  [/^ImportError: cannot import name/, { mistake: "import-name", title: "The module has nothing with this name", why: "Python found the module, but the name after import does not exist in it.", fix: "Check the spelling, and check in which file the name really stands." }],
  [/^(ModuleNotFoundError|ImportError)/, { mistake: "no-module", title: "Python cannot find this module", why: "The name after import is misspelled, or the module is not part of Python itself.", fix: "Check the spelling. Here, only the modules that come with Python are available." }],
  [/^UnicodeDecodeError/, { mistake: "wrong-encoding", title: "The file was written with another encoding", why: "A file holds bytes, and an encoding says which bytes mean which letter. These bytes do not fit the encoding that the program used.", fix: "Find out how the file was written, and give that encoding to open. Today it is usually encoding=\"utf-8\"." }],
  [/^JSONDecodeError/, { mistake: "bad-json", title: "This text is not correct JSON", why: "JSON is strict: double quotes around texts and keys, no comma after the last item, and true, false and null in small letters.", fix: "The message names a line and a column of the JSON text. Look there, and just before it." }],
  [/^FileExistsError/, { mistake: "already-there", title: "This name is already taken", why: "The program wanted to make a new file or folder, but there is one with this name.", fix: "Choose another name. For a folder, mkdir(exist_ok=True) accepts that it is already there." }],
  [/^FileNotFoundError/, { mistake: "no-file", title: "There is no file with this name", why: "The program tried to open a file that does not exist in this folder.", fix: "Check the name, or create the file first." }],
  [/^OperationalError: no such table/, { mistake: "no-such-table", title: "The database has no table with this name", why: "The SQL names a table that was never made with CREATE TABLE, or the name is spelled differently. A database in memory starts empty every time.", fix: "Check the spelling, and make sure that CREATE TABLE runs before this line." }],
  [/^OperationalError: no such column/, { mistake: "no-such-column", title: "The table has no column with this name", why: "The SQL names a column that the table does not have. A text in double quotes or without quotes is read as a column name; a text value needs single quotes.", fix: "Check the column names in CREATE TABLE, and write text values as 'Harbour'." }],
  [/^OperationalError: .*syntax error/, { mistake: "sql-syntax", title: "SQLite could not read this SQL", why: "A word, a comma or a quote is missing or out of place in the SQL text. The message names the place where SQLite gave up.", fix: "Read the SQL near the word in the message. If a value was pasted into the text, pass it with ? instead." }],
  [/^OperationalError/, { mistake: "sql-error", title: "The database refused this SQL", why: "SQLite could read the SQL, but could not carry it out.", fix: "Read the message after OperationalError: it names what is wrong." }],
  [/^IntegrityError/, { mistake: "constraint-failed", title: "A rule of the table was broken", why: "The table has a rule, such as CHECK, UNIQUE, NOT NULL or PRIMARY KEY, and the new or changed row breaks it. SQLite refused the change.", fix: "Check the value before you write it, or catch sqlite3.IntegrityError and undo the whole change with rollback." }],
  [/^ProgrammingError: Incorrect number of bindings/, { mistake: "wrong-bindings", title: "The number of values does not match the question marks", why: "Each ? in the SQL takes one value from the tuple. A single value in parentheses, (name), is not a tuple: Python then hands over each letter of the text.", fix: "Give exactly one value for each ?. A tuple of one value needs a comma: (name,)." }],
  [/^AssertionError/, { mistake: "assertion-failed", title: "An assert found a false condition", why: "assert checks a fact that must be true at this point. It was false, so the program stopped on purpose.", fix: "Find out which earlier line broke this fact, and fix that line." }],
  [/^RuntimeError: (dictionary|Set) changed size/, { mistake: "changed-while-looping", title: "The dictionary or set changed during the loop", why: "A loop goes through it, and at the same time something was added or removed. Python then no longer knows what comes next.", fix: "Loop over a list of the keys: for key in list(d). Then you may add and remove." }],
  [/^[A-Z]\w*(Error|Exception|Interrupt)\b/, { mistake: "exception", title: "The program stopped with an error", why: "Python met a situation that the program does not handle.", fix: "Read the last line of the message: it names the kind of problem and gives details." }],
];

/** For each line of trouble on the screen of a script. The first rule that fits wins. */
const bashRules: [RegExp, Omit<Explanation, "line" | "severity" | "original">][] = [
  [/paths must precede expression/, { mistake: "unquoted-pattern", title: "find got more words than you wrote", why: "Without quotes, Bash replaces a pattern such as *.txt with the matching names before find starts.", fix: "Put the pattern into quotes: -name '*.txt'." }],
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

/** Matched against the message of a Rust panic. */
const rustPanics: [RegExp, Omit<Explanation, "line" | "severity" | "original">][] = [
  [/^(?:range end index|slice index starts at) /, { mistake: "out-of-bounds", title: "This part of the list does not exist", why: "A slice a..b must stay inside the list: b can be at most the length, and a cannot be after b.", fix: "Check the length first, or use .get(a..b), which gives None instead of stopping." }],
  [/^index out of bounds/, { mistake: "out-of-bounds", title: "This position does not exist", why: "A Vec with 3 items has the positions 0, 1 and 2. Rust checks every position, and stops the program rather than read memory that is not part of the Vec.", fix: "Compare the position with .len() first, or use .get(i), which gives None instead of stopping." }],
  [/^(?:byte index|end byte index|start byte index) .* (?:out of range|is not a char boundary)/, { mistake: "out-of-bounds", title: "This part of the text does not exist", why: "The text is shorter than the part you asked for, or the position falls inside a letter such as é, which takes two bytes.", fix: "Check .len() of the text first, or use .chars() to go letter by letter." }],
  [/^attempt to (?:add|subtract|multiply|negate|shift left|shift right) with overflow/, { mistake: "overflow", title: "A number went past the limit of its type", why: "Each number type has a smallest and a largest value. A u8 holds 0 to 255, a u32 cannot go below 0. The result here did not fit, so Rust stopped the program instead of giving a wrong number.", fix: "Use a bigger type, or a signed one (i32) if it can go below 0. Or check before the calculation." }],
  [/^attempt to (?:divide by zero|calculate the remainder with a divisor of zero)/, { mistake: "divide-by-zero", title: "The program divided by zero", why: "Dividing a whole number by zero has no answer, so Rust stops the program.", fix: "Check that the number is not 0 before dividing." }],
  [/^called `Option::unwrap\(\)` on a `None` value/, { mistake: "unwrap-none", title: "unwrap() found nothing inside", why: "An Option holds Some(value) or None. unwrap() takes the value out, and stops the program when there is None.", fix: "Use match or if let Some(x) = ... to handle None. Or give a standard value with .unwrap_or(...)." }],
  [/^called `Result::unwrap\(\)` on an `Err` value/, { mistake: "unwrap-err", title: "unwrap() found an error inside", why: "A Result holds Ok(value) or Err(problem). unwrap() takes the value out, and stops the program when there is an error, for example text that is not a number.", fix: "Use match to handle the Err. Look at the text after Err value: it names the problem." }],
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
    const named = /main\.py", line \d+/.test(r.stderr) ? r.stderr.trim().split("\n").reverse().map((l) => l.replace(/^(?:\w+\.)+(?=[A-Z])/, "")).find((l) => /^[A-Z][\w.]*(Error|Exception|Interrupt|Iteration)\b/.test(l)) : undefined;
    const python = named && pythonRules.find(([p]) => p.test(named));
    const original = named ?? r.stderr.trim().split("\n").at(-1);
    const panic = r.stderr.match(/^The program panicked: (.*)$/m)?.[1];
    const rust = panic && rustPanics.find(([p]) => p.test(panic));
    if (python) add({ ...python[1], line, original });
    else if (rust) add({ ...rust[1], line, original: panic });
    else if (panic !== undefined) add({ mistake: "panic", title: "The program stopped itself with a panic", why: "A panic is Rust's emergency stop. Something happened that the program does not handle, so it stopped at once, before it could do harm.", fix: "Read the message after 'panicked'. It says what went wrong, and the line says where.", line, original: panic });
    else if (/thread '[^']*'(?: \(\d+\))? has overflowed its stack/.test(r.stderr)) add({ mistake: "endless-recursion", title: "The program ran out of room for function calls", why: "Every call needs some memory until it has finished. Most often, a function calls itself again and again and never stops.", fix: "Find the case in which the function must not call itself. Does every call come closer to it?", original });
    // C++: an exception that nobody caught.
    else if (/std::out_of_range/.test(r.stderr) && /what\(\):\s+sto/.test(r.stderr)) add({ mistake: "overflow", title: "The number in this text is too big for its type", why: "std::stoi makes an int, and an int has a limit. The text holds a number outside of this limit, so the program was stopped.", fix: "Check the text. If the number can really be so big, use a bigger type and std::stoll.", line, original });
    else if (/std::out_of_range/.test(r.stderr) && /map::at/.test(r.stderr)) add({ mistake: "missing-key", title: "The map has no such key", why: "at() works only for keys that exist. For any other key, it stops the program.", fix: "Check with contains() first, or use find().", line, original });
    else if (/std::out_of_range/.test(r.stderr)) add({ mistake: "out-of-bounds", title: "This position does not exist", why: "at(), substr() and similar functions check the position. It was outside, so they stopped the program. The first item has position 0, and the last one size() - 1.", fix: "Compare the position with size() before you use it.", line, original: r.stderr.trim().split("\n").find((l) => l.includes("what()")) ?? original });
    else if (/std::invalid_argument/.test(r.stderr) && /what\(\):\s+sto/.test(r.stderr)) add({ mistake: "not-a-number", title: "This text cannot be read as a number", why: "std::stoi and its family need text that begins with a number. An empty text or a word has none.", fix: "Look at what the text really holds. Print it between two signs, such as [ and ].", line, original });
    else if (/terminate called after throwing/.test(r.stderr)) add({ mistake: "uncaught-exception", title: "An exception was thrown, and nobody caught it", why: "throw reports a problem that a function cannot solve. If no catch takes care of it, the program ends at once.", fix: "Read the text after what(). Prevent the problem, or catch it where you can do something about it.", line, original: r.stderr.trim().split("\n").find((l) => l.includes("what()")) ?? original });
    else if (/bits\/stl_/.test(r.stderr)) add({ mistake: "empty-container", title: "The program asked an empty or too short collection for an item", why: "front(), back(), pop_back() and [ ] do not check whether the item exists.", fix: "Ask first: if (!v.empty()). Or use at(), which checks the position.", line, original });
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
    // C++ module "Functions": the compiler's warning about the missing return already explains it.
    else if (/reached the end of a value-returning function/.test(r.stderr) && all.some((e) => e.mistake === "missing-return")) { /* Nothing to add. */ }
    else if (/reference binding to null pointer/.test(r.stderr) && all.some((e) => e.mistake === "dangling")) { /* The same: the warning names the real cause. */ }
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
