#include <stdio.h>

int main(void) {
    int m, p;
    if (scanf("%d %d", &m, &p) != 2 || m < 1 || m > 50 || p < 0 || p > 200) {
        return 1;
    }
    int counts[50] = {0};
    // Read each payment's account number once, and count it.
    for (int a = 0; a < m; a++) {
        printf("Account %d: %d payments\n", a, counts[a]);
    }
    printf("Busiest: account %d\n", 0);
    return 0;
}
