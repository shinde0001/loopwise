#include <stdio.h>
#include <stdlib.h>

long looks = 0;

int linear(const int *numbers, int n, int want) {
    for (int i = 0; i < n; i++) {
        looks++;
        if (numbers[i] == want) {
            return i;
        }
    }
    return -1;
}

int main(void) {
    int n = 1000;
    int *numbers = malloc(n * sizeof *numbers);
    if (numbers == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        numbers[i] = 2 * i;
    }
    linear(numbers, n, 500);
    printf("customer 500: %ld looks\n", looks);
    looks = 0;
    linear(numbers, n, 3);
    printf("customer 3: %ld looks\n", looks);
    free(numbers);
    return 0;
}
