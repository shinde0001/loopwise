#include <stdio.h>

int main(void) {
    for (int machine = 1; machine <= 3; machine++) {
        printf("Machine %d:", machine);
        for (int box = 1; box <= 4; box++) {
            if (box == 3) {
                break;
            }
            printf(" box %d", box);
        }
        printf("\n");
    }
    return 0;
}
