#include <stdio.h>

void sort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int at = i;
        for (int k = i + 1; k < n; k++) {
            if (a[k] < a[at]) {
                at = k;
            }
        }
        int spare = a[i];
        a[i] = a[at];
        a[at] = spare;
    }
}

int main(void) {
    int a[50] = {0};
    int n = 0;
    scanf("%d", &n);
    for (int i = 0; i < n && i < 50; i++) {
        scanf("%d", &a[i]);
    }

    sort(a, n);

    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }
    printf("\n");
    return 0;
}
