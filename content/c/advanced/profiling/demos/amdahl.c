#include <stdio.h>

/* The whole program needs 100 units. A part with `share` units is made `factor` times faster. */
static double new_total(double share, double factor) {
    return (100.0 - share) + share / factor;
}

int main(void) {
    double shares[] = {78, 20, 1};
    double factors[] = {2, 10, 1000};
    printf("part  x2  x10  x1000\n");
    for (int s = 0; s < 3; s++) {
        printf("%3.0f%%", shares[s]);
        for (int f = 0; f < 3; f++) {
            printf(" %5.2f", 100.0 / new_total(shares[s], factors[f]));
        }
        printf("\n");
    }
    return 0;
}
