#include <stdio.h>

int main(void) {
    int cut, n;
    if (scanf("%d %d", &cut, &n) != 2) return 1;
    int wrong = 0;
    for (int i = 0; i < n; i++) {
        int x, y;
        if (scanf("%d %d", &x, &y) != 2) return 1;
        // Make the prediction p for x, and compare it with y.
    }
    printf("%d of %d wrong\n", wrong, n);
    return 0;
}
