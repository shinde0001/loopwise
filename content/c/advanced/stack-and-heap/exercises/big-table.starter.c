#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 4000000) {
        return 1;
    }
    int values[4000000];
    long long total = 0;
    for (int i = 0; i < n; i++) {
        values[i] = i % 10;
    }
    for (int i = 0; i < n; i++) {
        total += values[i];
    }
    printf("%lld\n", total);
    return 0;
}
