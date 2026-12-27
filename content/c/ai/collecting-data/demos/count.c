#include <stdio.h>

int main(void) {
    int labels[5] = {7, 1, 0, 1, 1};
    int zeros = 0, ones = 0, sevens = 0;
    for (int i = 0; i < 5; i++) {
        if (labels[i] == 0) {
            zeros++;
        } else if (labels[i] == 1) {
            ones++;
        } else {
            sevens++;
        }
    }
    printf("0: %d, 1: %d, 7: %d\n", zeros, ones, sevens);
    return 0;
}
