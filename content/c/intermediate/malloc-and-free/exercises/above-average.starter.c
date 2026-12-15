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

    // 1. Count the balances that are at least the average.
    // 2. Ask for a second block with exactly that many places.
    // 3. Copy those balances into it, in their order.
    // 4. Print the second block in one line, then free both blocks.

    free(balances);
    return 0;
}
