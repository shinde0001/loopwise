#include <stdio.h>

int main(void) {
    float weight = 0.0f;
    float bias = 0.0f;
    float x = 4.0f;
    printf("For %.0f customers: %.1f boxes\n", x * 100, weight * x + bias);
    printf("The program ended without an error.\n");
    return 0;
}
