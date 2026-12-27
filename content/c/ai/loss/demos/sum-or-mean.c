#include <stdio.h>

int main(void) {
    int days[3] = {4, 8, 16};
    for (int k = 0; k < 3; k++) {
        float sum = 0.0f;
        for (int i = 0; i < days[k]; i++) {
            float miss = 1.0f;
            sum += miss * miss;
        }
        printf("%2d days: sum %4.1f, mean %.1f\n", days[k], sum, sum / days[k]);
    }
    return 0;
}
