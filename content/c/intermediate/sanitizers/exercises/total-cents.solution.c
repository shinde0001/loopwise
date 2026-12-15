#include <stdio.h>

int main(void) {
    int n;
    long long total = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int amount;
        scanf("%d", &amount);
        total = total + amount;
    }
    printf("Total: %lld\n", total);
    return 0;
}
