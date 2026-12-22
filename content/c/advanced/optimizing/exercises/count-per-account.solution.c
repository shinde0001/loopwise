#include <stdio.h>

int main(void) {
    int m, p;
    if (scanf("%d %d", &m, &p) != 2 || m < 1 || m > 50 || p < 0 || p > 200) {
        return 1;
    }
    int counts[50] = {0};
    for (int i = 0; i < p; i++) {
        int account;
        if (scanf("%d", &account) != 1 || account < 0 || account >= m) {
            return 1;
        }
        counts[account]++;
    }
    int busiest = 0;
    for (int a = 0; a < m; a++) {
        printf("Account %d: %d payments\n", a, counts[a]);
        if (counts[a] > counts[busiest]) {
            busiest = a;
        }
    }
    printf("Busiest: account %d\n", busiest);
    return 0;
}
