#include <stdio.h>

int main(void) {
    int machine = 1;
    int box = 1;

    while (machine <= 3) {
        printf("Machine %d:", machine);
        while (box <= 4) {
            printf(" box %d", box);
            box = box + 1;
        }
        printf("\n");
        machine = machine + 1;
    }
    return 0;
}
