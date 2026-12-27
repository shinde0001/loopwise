#include <stdio.h>

int main(void) {
    const float degrees[6] = {28.0f, 32.0f, 28.0f, 32.0f, 58.0f, 62.0f};
    float train_sum = 0.0f, all_sum = 0.0f;
    for (int i = 0; i < 6; i++) {
        all_sum += degrees[i];
        if (i < 4) {
            train_sum += degrees[i];    /* the last two are the test part */
        }
    }
    printf("mean of the training part: %.1f\n", train_sum / 4);
    printf("mean of everything:        %.1f\n", all_sum / 6);
    return 0;
}
