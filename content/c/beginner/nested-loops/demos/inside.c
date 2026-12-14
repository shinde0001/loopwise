#include <stdio.h>

int main(void) {
    for (int machine = 1; machine <= 2; machine++) {
        for (int box = 1; box <= 3; box++) {
            printf("%d-%d ", machine, box);
        }
        printf("\n");
    }
    return 0;
}
