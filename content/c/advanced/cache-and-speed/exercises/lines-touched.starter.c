#include <stdio.h>

int main(void) {
    long long reads;
    long long stride;
    if (scanf("%lld %lld", &reads, &stride) != 2) {
        return 1;
    }
    /* The program reads the ints at the places 0, stride, 2 * stride, and so on.
       An int has 4 bytes, a line has 64 bytes, and the array starts at the beginning of a line. */
    long long lines = reads;
    printf("%lld\n", lines);
    return 0;
}
