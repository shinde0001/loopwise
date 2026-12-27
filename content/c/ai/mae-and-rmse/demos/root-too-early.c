#include <math.h>
#include <stdio.h>

int main(void) {
    float miss[4] = {0, 0, 0, 4};
    float roots = 0.0f;
    float squares = 0.0f;
    for (int i = 0; i < 4; i++) {
        roots += sqrtf(miss[i] * miss[i]);
        squares += miss[i] * miss[i];
    }
    printf("root of each day, then the mean: %.2f\n", roots / 4);
    printf("mean first, then one root:       %.2f\n", sqrtf(squares / 4));
    return 0;
}
