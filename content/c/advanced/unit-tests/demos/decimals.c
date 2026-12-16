#include <stdio.h>
#include <math.h>

int main(void) {
    double sum = 0.1 + 0.2;
    printf("exact compare: %d\n", sum == 0.3);
    printf("close enough:  %d\n", fabs(sum - 0.3) < 0.000001);
    return 0;
}
