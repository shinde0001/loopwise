#include <stdio.h>

int main(void) {
    unsigned n = 0;
    if (scanf("%u", &n) != 1 || n > 255) {
        return 1;
    }
    char digits[9] = "00000000";
    /* Fill digits from the right: the last place gets n % 2, then n is halved. */
    printf("%s\n", digits);
    return 0;
}
