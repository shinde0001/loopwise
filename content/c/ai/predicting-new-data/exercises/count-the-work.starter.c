#include <stdio.h>

int main(void) {
    float threshold, p;
    int predicted, label;
    int automatic = 0, wrong = 0;
    const int person = 0;
    if (scanf("%f", &threshold) != 1) {
        return 1;
    }
    while (scanf("%f %d %d", &p, &predicted, &label) == 3) {
        /* At the moment, the machine reads every slip. */
        automatic++;
        if (predicted != label) {
            wrong++;
        }
    }
    printf("automatic %d, wrong %d, person %d\n", automatic, wrong, person);
    return 0;
}
