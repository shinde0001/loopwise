#include <stdio.h>

long long total_to(int n) {
    if (n == 0) {
        return 0;
    }
    return n + total_to(n - 1);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) {
        return 1;
    }
    printf("%lld\n", total_to(n));
    return 0;
}
