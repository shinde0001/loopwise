#include <stdio.h>

int main(void) {
    double share = half(5);
    printf("%.1f\n", share);
    return 0;
}

double half(double n) {
    return n / 2;
}
