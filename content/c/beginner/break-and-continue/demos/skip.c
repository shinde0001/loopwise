#include <stdio.h>

int main(void) {
    for (int box = 1; box <= 4; box++) {
        if (box == 2) {
            continue;
        }
        printf("Box %d checked\n", box);
    }

    printf("Done\n");
    return 0;
}
