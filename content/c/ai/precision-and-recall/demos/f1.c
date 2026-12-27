#include <stdio.h>

float f1(float precision, float recall) {
    return 2.0f * precision * recall / (precision + recall);
}

int main(void) {
    printf("0.75 and 0.75: mean %.2f, F1 %.2f\n", (0.75f + 0.75f) / 2, f1(0.75f, 0.75f));
    printf("0.50 and 1.00: mean %.2f, F1 %.2f\n", (0.50f + 1.00f) / 2, f1(0.50f, 1.00f));
    printf("0.02 and 1.00: mean %.2f, F1 %.2f\n", (0.02f + 1.00f) / 2, f1(0.02f, 1.00f));
    return 0;
}
