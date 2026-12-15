#include <stdio.h>

int main(void) {
    int amounts[5] = {120, 40, 300, 0, 75};
    int *end = amounts + 5;

    for (int *p = amounts; p < end; p++) {
        printf("%td: %d\n", p - amounts, *p);
    }
    return 0;
}
