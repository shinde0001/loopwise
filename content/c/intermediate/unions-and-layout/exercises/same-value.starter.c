#include <stdio.h>
#include <string.h>

enum value_kind { VALUE_NUMBER, VALUE_TEXT };

struct value {
    enum value_kind kind;
    union {
        int number;
        char text[16];
    } as;
};

struct value read_value(void) {
    struct value v = {0};
    char letter = ' ';

    scanf(" %c", &letter);
    // n: read a number into v.as.number, t: read a word into v.as.text.
    return v;
}

int same_value(const struct value *a, const struct value *b) {
    // Return 1 if both hold the same kind and the same content.
    return 0;
}

int main(void) {
    struct value a = read_value();
    struct value b = read_value();

    printf("%s\n", same_value(&a, &b) ? "same" : "different");
    return 0;
}
