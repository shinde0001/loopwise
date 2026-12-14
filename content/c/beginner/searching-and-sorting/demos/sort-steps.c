#include <stdio.h>

int main(void) {
    int a[4] = {30, 40, 10, 20};
    int n = 4;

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

    printf("%d %d %d %d\n", a[0], a[1], a[2], a[3]);
    return 0;
}
