#include <stdio.h>

int main(void) {
    float weight = 2, bias = 6;
    float mean = 250, spread = 100;
    float customers = 400;
    printf("with the scaling:    %.0f boxes\n", weight * (customers - mean) / spread + bias);
    printf("without the scaling: %.0f boxes\n", weight * customers + bias);
    return 0;
}
