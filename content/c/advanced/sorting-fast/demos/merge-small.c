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
    int numbers[6] = {40, 15, 90, 60, 25, 70};
    int spare[6];
    merge_sort(numbers, spare, 0, 5);
    for (int i = 0; i < 6; i++) {
        printf("%d ", numbers[i]);
    }
    printf("\n%ld comparisons\n", comparisons);
    return 0;
}
