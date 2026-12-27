#include <stdio.h>

int main(void) {
    int n;
    int zeros = 0, ones = 0, sevens = 0;
    if (scanf("%d", &n) != 1) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        int label;
        if (scanf("%d", &label) != 1) {
            return 1;
        }
        if (label == 0) {
            zeros++;
        } else if (label == 1) {
            ones++;
        } else if (label == 7) {
            sevens++;
        }
    }
    printf("0: %d\n1: %d\n7: %d\n", zeros, ones, sevens);
    return 0;
}
