#include <stdio.h>

int main(void) {
    int train[3][4] = {{1, 0, 0, 1}, {0, 1, 1, 0}, {1, 1, 1, 0}};
    int labels[3]   = {0, 1, 7};
    int fresh[4]    = {1, 0, 1, 0};
    int smallest = 5, answer = -1;
    for (int r = 0; r < 3; r++) {
        int difference = 0;
        for (int i = 0; i < 4; i++) {
            difference += train[r][i] != fresh[i];
        }
        if (difference < smallest) {
            smallest = difference;
            answer = labels[r];
        }
    }
    printf("difference %d, answer %d\n", smallest, answer);
    return 0;
}
