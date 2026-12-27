#include <math.h>
#include <stdio.h>

int main(void) {
    float weight = 0.0f;
    float loss = 0.0f;
    int infinite = 0;
    int step = 0;
    while (!isnan(loss)) {
        float miss = weight * 4.0f - 9.0f;
        loss = miss * miss;
        if (isinf(loss) && !infinite) {
            infinite = 1;
            printf("step %d: the loss is infinite\n", step);
        }
        weight -= 0.15f * 2 * miss * 4.0f;
        step++;
    }
    printf("step %d: the loss is not a number any more\n", step - 1);
    return 0;
}
