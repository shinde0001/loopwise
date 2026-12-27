#include <stdio.h>

int main(void) {
    int cut, n;
    if (scanf("%d %d", &cut, &n) != 2) return 1;
    int wrong = 0;
    for (int i = 0; i < n; i++) {
        int x, y;
        if (scanf("%d %d", &x, &y) != 2) return 1;
        int p = x < cut ? 1 : 0;
        if (p != y) wrong++;
    }
    printf("%d of %d wrong\n", wrong, n);
    return 0;
}
