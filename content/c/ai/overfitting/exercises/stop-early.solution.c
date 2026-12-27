#include <stdio.h>

int main(void) {
    int patience;
    int n;
    float losses[100];
    scanf("%d %d", &patience, &n);
    for (int i = 0; i < n; i++) {
        scanf("%f", &losses[i]);
    }
    int best = 0;
    int last = 0;
    for (int i = 1; i < n && i - best <= patience; i++) {
        last = i;
        if (losses[i] < losses[best]) {
            best = i;
        }
    }
    printf("Stop after epoch %d, best epoch %d: %.2f\n", last + 1, best + 1, losses[best]);
    return 0;
}
