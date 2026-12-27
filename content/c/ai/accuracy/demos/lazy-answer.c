#include <stdio.h>

int main(void) {
    int y[10] = {0, 1, 7, 7, 1, 0, 1, 7, 0, 1};
    int digits[3] = {0, 1, 7};
    for (int d = 0; d < 3; d++) {
        int right = 0;
        for (int i = 0; i < 10; i++) {
            right += y[i] == digits[d];
        }
        printf("always answer %d: accuracy %.2f\n", digits[d], right / 10.0f);
    }
    return 0;
}
