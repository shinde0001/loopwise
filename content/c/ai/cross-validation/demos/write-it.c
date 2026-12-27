#include <math.h>
#include <stdio.h>

int main(void) {
    float losses[4] = {1.0f, 2.0f, 4.0f, 5.0f};
    float mean = 0.0f;
    for (int i = 0; i < 4; i++) {
        mean += losses[i] / 4;
    }
    float squares = 0.0f;
    for (int i = 0; i < 4; i++) {
        squares += (losses[i] - mean) * (losses[i] - mean) / 4;
    }
    printf("mean %.2f\n", mean);
    printf("spread %.2f\n", sqrtf(squares));
    return 0;
}
