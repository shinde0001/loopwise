#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

/* Turns the text into the scaled input x. Gives false when the text is not usable. */
bool prepare(const char *text, float *x) {
    char *end;
    float customers = strtof(text, &end);
    if (end == text || *end != '\0') {
        return false;
    }
    if (!(customers >= 100 && customers <= 400)) {
        return false;
    }
    *x = (customers - 250) / 100;
    return true;
}

int main(void) {
    char text[60];
    while (fgets(text, sizeof text, stdin) != NULL) {
        float x;
        text[strcspn(text, "\n")] = '\0';
        if (prepare(text, &x)) {
            printf("x = %.2f\n", x);
        } else {
            printf("refused\n");
        }
    }
    return 0;
}
