#include <stdio.h>

int main(void) {
    unsigned n = 0;
    if (scanf("%u", &n) != 1) {
        return 1;
    }
    int count = 0;
    while (n != 0) {
        count = count + (n & 1);
        n = n >> 1;
    }
    printf("%d\n", count);
    return 0;
}
