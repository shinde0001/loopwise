#include <stdio.h>

int main(void) {
    /* station, village, airport, open at night (0 = no, 1 = yes) */
    const float weights[4] = {5.0f, 2.0f, 6.0f, 1.0f};
    const float machines[3][4] = {
        {1, 0, 0, 0},
        {1, 0, 0, 1},
        {0, 1, 0, 1},
    };
    for (int m = 0; m < 3; m++) {
        float p = 0.0f;
        for (int i = 0; i < 4; i++) {
            p += weights[i] * machines[m][i];
        }
        printf("machine %d: %.0f boxes\n", m + 1, p);
    }
    return 0;
}
