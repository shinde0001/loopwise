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
    int amounts[5] = {120, 40, 300, 0, 75};

    sort(amounts, 5);
    printf("The amount on day 1 is %d\n", amounts[0]);
    return 0;
}
