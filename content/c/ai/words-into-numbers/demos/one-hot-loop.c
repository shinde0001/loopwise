#include <stdio.h>

int main(void) {
    int category = 2;
    float x[3];
    for (int i = 0; i < 3; i++) {
        if (i == category) {
            x[i] = 1.0f;
        } else {
            x[i] = 0.0f;
        }
    }
    printf("%.0f %.0f %.0f\n", x[0], x[1], x[2]);
    return 0;
}
