#include <stdio.h>
#include <math.h>

int main(void) {
    for (int z = -6; z <= 6; z += 2) {
        float p = 1.0f / (1.0f + expf(-(float)z));
        printf("z = %2d  p = %.3f  ", z, p);
        for (int i = 0; i < (int)(p * 40.0f); i++) {
            printf("#");
        }
        printf("\n");
    }
    return 0;
}
