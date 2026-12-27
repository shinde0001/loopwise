#include <stdio.h>

int main(void) {
    int n;
    int zeros = 0, ones = 0, sevens = 0;
    if (scanf("%d", &n) != 1) {
        return 1;
    }
    /* Read n labels and count each digit. */

    printf("0: %d\n1: %d\n7: %d\n", zeros, ones, sevens);
    return 0;
}
