#include <stdio.h>

int main(void) {
    float degrees[5] = {30.0f, 31.0f, -999.0f, 29.0f, 30.0f};
    float sum_all = 0.0f, sum_known = 0.0f;
    int known = 0;
    for (int i = 0; i < 5; i++) {
        sum_all += degrees[i];
        if (degrees[i] != -999.0f) {
            sum_known += degrees[i];
            known++;
        }
    }
    printf("mean with the code:    %.1f\n", sum_all / 5);
    printf("mean of the known %d:   %.1f\n", known, sum_known / known);
    return 0;
}
