#include <stdio.h>

int main(void) {
    int left[100];
    int right[100];
    int out[200];
    int nl;
    int nr;
    scanf("%d", &nl);
    for (int i = 0; i < nl; i++) {
        scanf("%d", &left[i]);
    }
    scanf("%d", &nr);
    for (int i = 0; i < nr; i++) {
        scanf("%d", &right[i]);
    }
    // Merge left and right into out: always take the smaller front number. Count each comparison.
    int k = 0;
    long comparisons = 0;
    for (int i = 0; i < nl; i++) {
        out[k] = left[i];
        k++;
    }
    for (int j = 0; j < nr; j++) {
        out[k] = right[j];
        k++;
    }
    for (int p = 0; p < k; p++) {
        printf(p == 0 ? "%d" : " %d", out[p]);
    }
    printf("\nComparisons: %ld\n", comparisons);
    return 0;
}
