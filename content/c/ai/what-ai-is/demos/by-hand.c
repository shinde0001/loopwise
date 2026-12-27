#include <stdio.h>

int main(void) {
    int x[4] = {6, 8, 11, 12};
    for (int i = 0; i < 4; i++) {
        int p = x[i] < 12 ? 1 : 0;
        printf("%2d dark squares -> %d\n", x[i], p);
    }
    return 0;
}
