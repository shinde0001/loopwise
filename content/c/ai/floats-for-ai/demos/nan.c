#include <stdio.h>
#include <math.h>

int main(void) {
    float big = expf(100.0f);
    float strange = big - big;
    printf("big: %f\n", big);
    printf("strange is a number: %d\n", !isnan(strange));
    printf("strange == strange: %d\n", strange == strange);
    printf("strange + 1 is a number: %d\n", !isnan(strange + 1.0f));
    return 0;
}
