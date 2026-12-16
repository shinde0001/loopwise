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
    int i = 0;
    int j = 0;
    int k = 0;
    long comparisons = 0;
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
    for (int p = 0; p < k; p++) {
        printf(p == 0 ? "%d" : " %d", out[p]);
    }
    printf("\nComparisons: %ld\n", comparisons);
    return 0;
}
