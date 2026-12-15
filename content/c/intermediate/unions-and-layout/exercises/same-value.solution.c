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
    if (letter == 'n') {
        v.kind = VALUE_NUMBER;
        scanf("%d", &v.as.number);
    } else {
        v.kind = VALUE_TEXT;
        scanf("%15s", v.as.text);
    }
    return v;
}

int same_value(const struct value *a, const struct value *b) {
    if (a->kind != b->kind) {
        return 0;
    }
    switch (a->kind) {
    case VALUE_NUMBER:
        return a->as.number == b->as.number;
    case VALUE_TEXT:
        return strcmp(a->as.text, b->as.text) == 0;
    }
    return 0;
}

int main(void) {
    struct value a = read_value();
    struct value b = read_value();

    printf("%s\n", same_value(&a, &b) ? "same" : "different");
    return 0;
}
