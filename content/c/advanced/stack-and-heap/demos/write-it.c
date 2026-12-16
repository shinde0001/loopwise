#include <stdio.h>

long long total_to(int n) {
    if (n == 0) {
        return 0;
    }
    return n + total_to(n - 1);
}

int main(void) {
    printf("%lld\n", total_to(1000));
    return 0;
}
