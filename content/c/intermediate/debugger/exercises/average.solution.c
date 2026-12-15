#include <stdio.h>

int main(void) {
    int n;
    int sum = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int amount;
        scanf("%d", &amount);
        sum = sum + amount;
    }
    printf("Average: %d\n", sum / n);
    return 0;
}
