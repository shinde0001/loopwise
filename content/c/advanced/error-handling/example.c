#include <errno.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

typedef enum {
    AMOUNT_OK,
    AMOUNT_EMPTY,
    AMOUNT_BAD_TEXT,
    AMOUNT_TOO_BIG
} AmountStatus;

const char *amount_message(AmountStatus s) {
    switch (s) {
        case AMOUNT_OK: return "ok";
        case AMOUNT_EMPTY: return "nothing was typed";
        case AMOUNT_BAD_TEXT: return "not a whole number";
        case AMOUNT_TOO_BIG: return "number too big";
    }
    return "unknown status";
}

AmountStatus amount_parse(const char *text, int *out) {
    if (text == NULL || text[0] == '\0') return AMOUNT_EMPTY;
    char *end;
    errno = 0;
    long value = strtol(text, &end, 10);
    if (end == text || *end != '\0') return AMOUNT_BAD_TEXT;
    if (errno == ERANGE || value > INT_MAX || value < INT_MIN) return AMOUNT_TOO_BIG;
    *out = (int)value;
    return AMOUNT_OK;
}

int main(void) {
    const char *inputs[] = {"250", "", "12x", "99999999999"};
    for (int i = 0; i < 4; i++) {
        int amount = 0;
        AmountStatus s = amount_parse(inputs[i], &amount);
        if (s == AMOUNT_OK) {
            printf("\"%s\" -> %d\n", inputs[i], amount);
        } else {
            printf("\"%s\" -> error: %s\n", inputs[i], amount_message(s));
        }
    }
    return 0;
}
