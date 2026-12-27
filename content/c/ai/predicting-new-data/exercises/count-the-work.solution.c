#include <stdio.h>

int main(void) {
    float threshold, p;
    int predicted, label;
    int automatic = 0, wrong = 0, person = 0;
    if (scanf("%f", &threshold) != 1) {
        return 1;
    }
    while (scanf("%f %d %d", &p, &predicted, &label) == 3) {
        if (p >= threshold) {
            automatic++;
            if (predicted != label) {
                wrong++;
            }
        } else {
            person++;
        }
    }
    printf("automatic %d, wrong %d, person %d\n", automatic, wrong, person);
    return 0;
}
