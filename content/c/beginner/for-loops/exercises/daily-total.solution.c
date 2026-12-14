#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    int total = 0;
    for (int i = 1; i <= n; i++) {
        int amount;
        scanf("%d", &amount);
        total = total + amount;
    }
    printf("Total: %d\n", total);

    return 0;
}
