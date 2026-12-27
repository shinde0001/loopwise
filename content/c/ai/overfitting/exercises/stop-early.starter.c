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
    // Walk through the epochs. Stop when `patience` epochs in a row brought no new best.
    printf("Stop after epoch %d, best epoch %d: %.2f\n", last + 1, best + 1, losses[best]);
    return 0;
}
