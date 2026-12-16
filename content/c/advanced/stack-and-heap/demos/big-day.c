#include <stdio.h>

int main(void) {
    int amounts[3000000];
    long long total = 0;

    for (int i = 0; i < 3000000; i++) {
        amounts[i] = i % 100;
    }
    for (int i = 0; i < 3000000; i++) {
        total += amounts[i];
    }
    printf("%lld\n", total);
    return 0;
}
