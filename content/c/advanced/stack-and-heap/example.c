#include <stdio.h>
#include <stdlib.h>

static int calls = 0;

long long fee_total(const int *amounts, int n) {
    calls++;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += amounts[i] / 100;
    }
    return total;
}

int main(void) {
    int n = 12;
    int *amounts = malloc(n * sizeof *amounts);
    if (amounts == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        amounts[i] = i * 70;
    }
    printf("%lld\n", fee_total(amounts, n));
    printf("%d call\n", calls);
    free(amounts);
    return 0;
}
