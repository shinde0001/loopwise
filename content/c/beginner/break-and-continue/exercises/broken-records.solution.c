#include <stdio.h>

int main(void) {
    int n = 0;
    scanf("%d", &n);

    int valid = 0;
    int total = 0;
    for (int i = 1; i <= n; i++) {
        int amount = 0;
        scanf("%d", &amount);

        if (amount < 0) {
            continue;
        }

        valid = valid + 1;
        total = total + amount;
    }

    printf("Valid: %d\n", valid);
    printf("Total: %d\n", total);
    return 0;
}
