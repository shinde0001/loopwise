#include <stdio.h>

int main(void) {
    long long s1, ns1, s2, ns2;
    if (scanf("%lld %lld %lld %lld", &s1, &ns1, &s2, &ns2) != 4) {
        return 1;
    }
    long long start = s1 * 1000000000LL + ns1;
    long long end = s2 * 1000000000LL + ns2;
    long long ms = (end - start) / 1000000;
    printf("Elapsed: %lld ms\n", ms);
    return 0;
}
