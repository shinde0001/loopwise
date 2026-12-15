#include <stdio.h>

int main(void) {
    unsigned n = 0;
    unsigned base = 0;
    if (scanf("%u %u", &n, &base) != 2 || base < 2 || base > 16) {
        return 1;
    }
    const char symbols[] = "0123456789ABCDEF";
    char digits[40];
    int count = 0;
    do {
        digits[count] = symbols[n % base];
        n = n / base;
        count++;
    } while (n > 0);
    for (int i = count - 1; i >= 0; i--) {
        printf("%c", digits[i]);
    }
    printf("\n");
    return 0;
}
