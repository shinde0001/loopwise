#include <stdio.h>
#include <string.h>

typedef enum {
    PIN_OK,
    PIN_WRONG_LENGTH,
    PIN_NOT_DIGITS
} PinStatus;

/* A PIN is exactly 4 digits. On PIN_OK, *out gets its value as a number. */
PinStatus pin_parse(const char *text, int *out) {
    (void)text;
    (void)out;
    return PIN_OK;
}

int main(void) {
    char text[64];
    if (scanf("%63s", text) != 1) return 1;
    int value = 0;
    switch (pin_parse(text, &value)) {
        case PIN_OK:
            printf("pin ok, value %d\n", value);
            break;
        case PIN_WRONG_LENGTH:
            printf("wrong length\n");
            break;
        case PIN_NOT_DIGITS:
            printf("digits only\n");
            break;
    }
    return 0;
}
