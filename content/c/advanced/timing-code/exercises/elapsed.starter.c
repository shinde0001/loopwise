#include <stdio.h>

int main(void) {
    long long s1, ns1, s2, ns2;
    if (scanf("%lld %lld %lld %lld", &s1, &ns1, &s2, &ns2) != 4) {
        return 1;
    }
    // Change both readings into nanoseconds, subtract, and change the result into milliseconds.
    long long ms = 0;
    printf("Elapsed: %lld ms\n", ms);
    return 0;
}
