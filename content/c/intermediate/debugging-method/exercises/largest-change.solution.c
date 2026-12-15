#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int best;
    scanf("%d", &best);
    for (int i = 1; i < n; i++) {
        int change;
        scanf("%d", &change);
        if (change > best) {
            best = change;
        }
    }
    printf("Best change: %d\n", best);
    return 0;
}
