#include <stdio.h>
#include <stdlib.h>

long comparisons = 0;

void selection_sort(int *numbers, int n) {
    for (int i = 0; i < n - 1; i++) {
        int smallest = i;
        for (int j = i + 1; j < n; j++) {
            comparisons++;
            if (numbers[j] < numbers[smallest]) {
                smallest = j;
            }
        }
        int spare = numbers[i];
        numbers[i] = numbers[smallest];
        numbers[smallest] = spare;
    }
}

void merge(int *numbers, int *spare, int low, int middle, int high) {
    int i = low;
    int j = middle + 1;
    int k = low;
    while (i <= middle && j <= high) {
        comparisons++;
        if (numbers[i] <= numbers[j]) {
            spare[k] = numbers[i];
            i++;
        } else {
            spare[k] = numbers[j];
            j++;
        }
        k++;
    }
    while (i <= middle) {
        spare[k] = numbers[i];
        i++;
        k++;
    }
    while (j <= high) {
        spare[k] = numbers[j];
        j++;
        k++;
    }
    for (k = low; k <= high; k++) {
        numbers[k] = spare[k];
    }
}

void merge_sort(int *numbers, int *spare, int low, int high) {
    if (low >= high) {
        return;
    }
    int middle = low + (high - low) / 2;
    merge_sort(numbers, spare, low, middle);
    merge_sort(numbers, spare, middle + 1, high);
    merge(numbers, spare, low, middle, high);
}

int main(void) {
    int n = 1000;
    int *first = malloc(n * sizeof *first);
    int *second = malloc(n * sizeof *second);
    int *spare = malloc(n * sizeof *spare);
    if (first == NULL || second == NULL || spare == NULL) {
        return 1;
    }
    unsigned int seed = 12345;
    for (int i = 0; i < n; i++) {
        seed = seed * 1103515245u + 12345u;
        first[i] = (int)((seed >> 16) % 100000);
        second[i] = first[i];
    }
    selection_sort(first, n);
    printf("selection sort: %ld comparisons\n", comparisons);
    comparisons = 0;
    merge_sort(second, spare, 0, n - 1);
    printf("merge sort:     %ld comparisons\n", comparisons);
    int same = 1;
    for (int i = 0; i < n; i++) {
        if (first[i] != second[i]) {
            same = 0;
        }
    }
    printf("same result: %s\n", same ? "yes" : "no");
    free(first);
    free(second);
    free(spare);
    return 0;
}
