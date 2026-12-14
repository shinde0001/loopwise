#include <stdio.h>

int selection_sort(int a[], int n) {
    int comparisons = 0;
    for (int i = 0; i < n - 1; i++) {
        int at = i;
        for (int k = i + 1; k < n; k++) {
            comparisons++;
            if (a[k] < a[at]) {
                at = k;
            }
        }
        int spare = a[i];
        a[i] = a[at];
        a[at] = spare;
    }
    return comparisons;
}

int insertion_sort(int a[], int n) {
    int comparisons = 0;
    for (int i = 1; i < n; i++) {
        int card = a[i];
        int k = i;
        while (k > 0) {
            comparisons++;
            if (a[k - 1] <= card) {
                break;
            }
            a[k] = a[k - 1];
            k--;
        }
        a[k] = card;
    }
    return comparisons;
}

int main(void) {
    int a[8] = {1, 2, 3, 5, 4, 6, 7, 8};
    int b[8] = {0};
    for (int i = 0; i < 8; i++) {
        b[i] = a[i];
    }

    printf("Selection sort: %d comparisons\n", selection_sort(a, 8));
    printf("Insertion sort: %d comparisons\n", insertion_sort(b, 8));
    return 0;
}
