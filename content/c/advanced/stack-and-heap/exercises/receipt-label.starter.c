#include <stdio.h>

char *receipt_label(int number) {
    char text[32];
    snprintf(text, sizeof text, "Receipt no. %d", number);
    return text;
}

int main(void) {
    int number;
    if (scanf("%d", &number) != 1) {
        return 1;
    }
    printf("%s\n", receipt_label(number));
    return 0;
}
