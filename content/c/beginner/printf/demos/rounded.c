#include <stdio.h>

int main(void) {
    double length = 19.996;

    printf("[%.2f]\n", length);
    printf("[%.1f]\n", length);
    printf("[%8.3f]\n", length);
    return 0;
}
