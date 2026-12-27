#include <stdio.h>
#include <math.h>

int main(void) {
    const float hot[4] = {58.0f, 62.0f, 58.0f, 62.0f};   /* a machine with a fever */
    float sum = 0.0f, squares = 0.0f;
    for (int i = 0; i < 4; i++) {
        sum += hot[i];
    }
    float own_mean = sum / 4;
    for (int i = 0; i < 4; i++) {
        squares += (hot[i] - own_mean) * (hot[i] - own_mean);
    }
    float own_spread = sqrtf(squares / 4);

    for (int i = 0; i < 2; i++) {
        printf("%.0f degrees: own numbers %4.1f, training numbers %4.1f\n",
               hot[i], (hot[i] - own_mean) / own_spread, (hot[i] - 30.0f) / 2.0f);
    }
    return 0;
}
