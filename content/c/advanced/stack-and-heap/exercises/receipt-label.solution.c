#include <stdio.h>

void receipt_label(char *out, size_t size, int number) {
    snprintf(out, size, "Receipt no. %d", number);
}

int main(void) {
    int number;
    if (scanf("%d", &number) != 1) {
        return 1;
    }
    char text[32];
    receipt_label(text, sizeof text, number);
    printf("%s\n", text);
    return 0;
}
