#include <stdio.h>

int main(void) {
    long long reads;
    long long stride;
    if (scanf("%lld %lld", &reads, &stride) != 2) {
        return 1;
    }
    long long lines = 0;
    long long last = -1;
    for (long long k = 0; k < reads; k++) {
        long long line = k * stride * 4 / 64;
        if (line != last) {
            lines++;
            last = line;
        }
    }
    printf("%lld\n", lines);
    return 0;
}
