#include <math.h>
#include <stdio.h>

int main(void) {
    float miss[4] = {3, -3, 2, -2};
    float with_sign = 0.0f;
    float without_sign = 0.0f;
    for (int i = 0; i < 4; i++) {
        with_sign += miss[i];
        without_sign += fabsf(miss[i]);
    }
    printf("mean with signs: %.2f\n", with_sign / 4);
    printf("mean without signs: %.2f\n", without_sign / 4);
    return 0;
}
