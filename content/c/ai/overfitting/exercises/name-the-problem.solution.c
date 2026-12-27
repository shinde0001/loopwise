#include <stdio.h>

int main(void) {
    float target;
    int n;
    scanf("%f %d", &target, &n);
    for (int i = 0; i < n; i++) {
        float training;
        float validation;
        scanf("%f %f", &training, &validation);
        if (training > target) {
            printf("Model %d: underfitting\n", i + 1);
        } else if (validation > target) {
            printf("Model %d: overfitting\n", i + 1);
        } else {
            printf("Model %d: good\n", i + 1);
        }
    }
    return 0;
}
