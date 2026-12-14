#include <stdio.h>

int main(void) {
    int box = 1;

    while (box <= 4) {
        if (box == 2) {
            continue;
        }
        printf("Box %d checked\n", box);
        box = box + 1;
    }

    printf("Done\n");
    return 0;
}
