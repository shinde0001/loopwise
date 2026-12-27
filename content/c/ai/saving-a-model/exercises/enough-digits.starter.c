#include <stdio.h>
#include <stdlib.h>

int main(void) {
    float weight;
    if (scanf("%f", &weight) != 1) {
        return 1;
    }
    char text[60];
    snprintf(text, sizeof text, "%.2f", weight);
    float back = strtof(text, NULL);
    printf("saved as %s, %s\n", text, back == weight ? "the same" : "changed");
    return 0;
}
