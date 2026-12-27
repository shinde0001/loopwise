#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

bool prepare(const char *text, float *x) {
    char *end;
    float customers = strtof(text, &end);
    if (end == text || *end != '\0' || !(customers >= 100 && customers <= 400)) {
        return false;
    }
    *x = (customers - 250) / 100;
    return true;
}

float predict(float x) { return 2 * x + 6; }

/* Writes one line of the log. Gives the boxes ordered, or -1 when a person decides. */
float handle(const char *text, int number) {
    float x;
    if (!prepare(text, &x)) {
        printf("%d: \"%s\" person\n", number, text);
        return -1;
    }
    float boxes = predict(x);
    printf("%d: \"%s\" order %.1f\n", number, text, boxes);
    return boxes;
}

int main(void) {
    char text[60];
    int number = 0, person = 0;
    float total = 0;
    while (fgets(text, sizeof text, stdin) != NULL) {
        text[strcspn(text, "\n")] = '\0';
        number++;
        float boxes = handle(text, number);
        if (boxes < 0) {
            person++;
        } else {
            total += boxes;
        }
    }
    printf("requests %d, person %d, boxes %.1f\n", number, person, total);
    return 0;
}
