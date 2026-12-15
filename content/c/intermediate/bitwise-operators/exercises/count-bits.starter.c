#include <stdio.h>

int main(void) {
    unsigned n = 0;
    if (scanf("%u", &n) != 1) {
        return 1;
    }
    int count = 0;
    if (n & 1) {
        count = 1;
    }
    printf("%d\n", count);
    return 0;
}
