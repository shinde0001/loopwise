#include <stdio.h>

int main(void) {
    float x0 = 3.0f, x1 = 5.0f;
    float h0 = 2.0f * x0 + 1.0f * x1;
    float h1 = 1.0f * x0 - 1.0f * x1;
    float two_layers = 3.0f * h0 + 4.0f * h1;
    float one_layer = 10.0f * x0 - 1.0f * x1;
    printf("two layers: %.0f\n", two_layers);
    printf("one layer:  %.0f\n", one_layer);
    return 0;
}
