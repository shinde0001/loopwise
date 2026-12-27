#include <stdio.h>
#include <math.h>

int best_place(const float *v, int n) {
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (v[i] < v[best]) {
            best = i;
        }
    }
    return best;
}

int main(void) {
    float losses[] = {NAN, 0.40f, 0.07f};
    printf("chosen: number %d\n", best_place(losses, 3));
    printf("0.07 < NAN is %d\n", losses[2] < losses[0]);
    return 0;
}
