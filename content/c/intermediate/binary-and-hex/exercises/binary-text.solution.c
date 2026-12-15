#include <stdio.h>

int main(void) {
    unsigned n = 0;
    if (scanf("%u", &n) != 1 || n > 255) {
        return 1;
    }
    char digits[9] = "00000000";
    for (int i = 7; i >= 0; i--) {
        digits[i] = '0' + n % 2;
        n = n / 2;
    }
    printf("%s\n", digits);
    return 0;
}
