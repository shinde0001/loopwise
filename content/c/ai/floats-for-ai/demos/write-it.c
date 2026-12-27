#include <stdio.h>

int main(void) {
    float small = 0.0f;
    double large = 0.0;
    int next_print = 10;
    for (int i = 1; i <= 1000000; i++) {
        small += 0.1f;
        large += 0.1;
        if (i == next_print) {
            printf("%7d times: float %13.4f   double %13.4f\n", i, small, large);
            next_print *= 10;
        }
    }
    return 0;
}
