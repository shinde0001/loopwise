#include <stdio.h>
#include <stdlib.h>

long comparisons = 0;

void quick_sort(int *numbers, int low, int high) {
    if (low >= high) {
        return;
    }
    int pivot = numbers[high];
    int store = low;
    for (int i = low; i < high; i++) {
        comparisons++;
        if (numbers[i] < pivot) {
            int spare = numbers[i];
            numbers[i] = numbers[store];
            numbers[store] = spare;
            store++;
        }
    }
    int spare = numbers[store];
    numbers[store] = numbers[high];
    numbers[high] = spare;
    quick_sort(numbers, low, store - 1);
    quick_sort(numbers, store + 1, high);
}

int main(void) {
    int n = 2000;
    int *numbers = malloc(n * sizeof *numbers);
    if (numbers == NULL) {
        return 1;
    }
    unsigned int seed = 12345;
    for (int i = 0; i < n; i++) {
        seed = seed * 1103515245u + 12345u;
        numbers[i] = (int)((seed >> 16) % 100000);
    }
    quick_sort(numbers, 0, n - 1);
    printf("mixed numbers:   %ld comparisons\n", comparisons);
    for (int i = 0; i < n; i++) {
        numbers[i] = i;
    }
    comparisons = 0;
    quick_sort(numbers, 0, n - 1);
    printf("in order already: %ld comparisons\n", comparisons);
    free(numbers);
    return 0;
}
