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

int binary(const int *numbers, int n, int want) {
    int low = 0;
    int high = n - 1;
    while (low <= high) {
        int middle = low + (high - low) / 2;
        looks++;
        if (numbers[middle] == want) {
            return middle;
        }
        if (numbers[middle] < want) {
            low = middle + 1;
        } else {
            high = middle - 1;
        }
    }
    return -1;
}

int main(void) {
    int sizes[2] = {1000, 1000000};
    for (int s = 0; s < 2; s++) {
        int n = sizes[s];
        int *numbers = malloc(n * sizeof *numbers);
        if (numbers == NULL) {
            return 1;
        }
        for (int i = 0; i < n; i++) {
            numbers[i] = 2 * i;
        }
        looks = 0;
        linear(numbers, n, 2 * n);
        printf("%d customers: linear %ld looks, ", n, looks);
        looks = 0;
        binary(numbers, n, 2 * n);
        printf("binary %ld looks\n", looks);
        free(numbers);
    }
    return 0;
}
