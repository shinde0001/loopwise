#include <stdio.h>

int main(void) {
    int n;
    int total = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int amount;
        scanf("%d", &amount);
        total = total + amount;
    }
    printf("Total: %d\n", total);
    return 0;
}
