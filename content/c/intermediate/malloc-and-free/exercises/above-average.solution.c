#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 0;
    if (scanf("%d", &n) != 1 || n < 1) {
        printf("No customers\n");
        return 1;
    }
    int *balances = malloc(n * sizeof *balances);
    if (balances == NULL) {
        printf("Not enough memory\n");
        return 1;
    }
    int total = 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &balances[i]);
        total = total + balances[i];
    }
    int average = total / n;
    printf("Average: %d\n", average);

    int count = 0;
    for (int i = 0; i < n; i++) {
        if (balances[i] >= average) {
            count++;
        }
    }
    int *high = malloc(count * sizeof *high);
    if (high == NULL) {
        printf("Not enough memory\n");
        free(balances);
        return 1;
    }
    int k = 0;
    for (int i = 0; i < n; i++) {
        if (balances[i] >= average) {
            high[k] = balances[i];
            k++;
        }
    }
    for (int i = 0; i < count; i++) {
        printf("%d ", high[i]);
    }
    printf("\n");

    free(high);
    free(balances);
    return 0;
}
