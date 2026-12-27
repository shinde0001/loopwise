#include <math.h>
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    float miss = -0.8f;
    printf("abs:   %.2f\n", (float)abs(miss));
    printf("fabsf: %.2f\n", fabsf(miss));
    return 0;
}
