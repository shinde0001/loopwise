#include <stdio.h>

int main(void) {
    char line[8];
    int ink = 0;
    for (int row = 0; row < 5; row++) {
        if (scanf("%7s", line) != 1) {
            return 1;
        }
        for (int col = 0; col < 5; col++) {
            if (line[col] == '#') {
                ink++;
            }
        }
    }
    printf("ink %d\n", ink);
    return 0;
}
