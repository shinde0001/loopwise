#include <stdio.h>

int main(void) {
    int n, m;
    int train[100];
    if (scanf("%d %d", &n, &m) != 2 || n < 0 || n > 100) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &train[i]) != 1) {
            return 1;
        }
    }
    int seen = 0;
    for (int i = 0; i < m; i++) {
        int slip;
        if (scanf("%d", &slip) != 1) {
            return 1;
        }
        /* Is this slip in the training part? */
    }
    printf("%d of %d seen before\n", seen, m);
    printf(seen == 0 ? "clean\n" : "leak\n");
    return 0;
}
