#include <stdio.h>

int main(void) {
    int n;
    int average = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int sum = 0;
        int amount;
        scanf("%d", &amount);
        sum = sum + amount;
        average = sum / n;
    }
    printf("Average: %d\n", average);
    return 0;
}
