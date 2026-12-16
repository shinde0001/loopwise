#include <stdio.h>

long comparisons = 0;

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

// Sort numbers[low..high] by cutting it in two, sorting both halves, and merging them.
void merge_sort(int *numbers, int *spare, int low, int high) {
}

int main(void) {
    int n;
    int numbers[200];
    int spare[200];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &numbers[i]);
    }
    merge_sort(numbers, spare, 0, n - 1);
    for (int i = 0; i < n; i++) {
        printf(i == 0 ? "%d" : " %d", numbers[i]);
    }
    printf("\nComparisons: %ld\n", comparisons);
    return 0;
}
