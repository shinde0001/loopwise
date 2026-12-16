#include <stdio.h>

long inversions = 0;

void merge(int *numbers, int *spare, int low, int middle, int high) {
    int i = low;
    int j = middle + 1;
    int k = low;
    while (i <= middle && j <= high) {
        if (numbers[i] <= numbers[j]) {
            spare[k] = numbers[i];
            i++;
        } else {
            spare[k] = numbers[j];
            j++;
            inversions += middle - i + 1;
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
    int n;
    int numbers[1000];
    int spare[1000];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &numbers[i]);
    }
    merge_sort(numbers, spare, 0, n - 1);
    printf("Inversions: %ld\n", inversions);
    return 0;
}
