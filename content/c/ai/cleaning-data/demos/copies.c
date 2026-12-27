#include <stdio.h>

int main(void) {
    /* The same hot minute was sent four times. */
    float with_copies[6] = {30.0f, 30.0f, 60.0f, 60.0f, 60.0f, 60.0f};
    float once[3]        = {30.0f, 30.0f, 60.0f};
    float a = 0.0f, b = 0.0f;
    for (int i = 0; i < 6; i++) {
        a += with_copies[i];
    }
    for (int i = 0; i < 3; i++) {
        b += once[i];
    }
    printf("mean with copies: %.1f\n", a / 6);
    printf("mean without:     %.1f\n", b / 3);
    return 0;
}
