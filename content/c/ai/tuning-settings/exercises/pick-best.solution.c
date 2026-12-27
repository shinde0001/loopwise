#include <stdio.h>
#include <math.h>

/* Gives the place of the smallest real loss, or -1 if there is none. */
int pick_best(const float *losses, int n) {
    int best = -1;
    for (int i = 0; i < n; i++) {
        if (isfinite(losses[i]) && (best == -1 || losses[i] < losses[best])) {
            best = i;
        }
    }
    return best;
}

int main(void) {
    float losses[20];
    int n = 0;
    while (n < 20 && scanf("%f", &losses[n]) == 1) {
        n++;
    }
    int best = pick_best(losses, n);
    if (best == -1) {
        printf("no usable setting\n");
    } else {
        printf("setting %d, loss %.2f\n", best + 1, losses[best]);
    }
    return 0;
}
