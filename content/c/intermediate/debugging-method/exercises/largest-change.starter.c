#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int best = 0;
    for (int i = 0; i < n; i++) {
        int change;
        scanf("%d", &change);
        if (change > best) {
            best = change;
        }
    }
    printf("Best change: %d\n", best);
    return 0;
}
