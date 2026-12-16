#include <stdio.h>

long comparisons = 0;

int merge(const int *left, int nl, const int *right, int nr, int *out) {
    int i = 0;
    int j = 0;
    int k = 0;
    while (i < nl && j < nr) {
        comparisons++;
        if (left[i] <= right[j]) {
            out[k] = left[i];
            i++;
        } else {
            out[k] = right[j];
            j++;
        }
        k++;
    }
    while (i < nl) {
        out[k] = left[i];
        i++;
        k++;
    }
    while (j < nr) {
        out[k] = right[j];
        j++;
        k++;
    }
    return k;
}

int main(void) {
    int morning[3] = {10, 40, 70};
    int evening[3] = {20, 50, 60};
    int day[6];
    int n = merge(morning, 3, evening, 3, day);
    for (int i = 0; i < n; i++) {
        printf("%d ", day[i]);
    }
    printf("\n%ld comparisons\n", comparisons);
    return 0;
}
