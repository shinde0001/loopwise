#include <stdio.h>

int main(void) {
    int machines = 3;
    int boxes = 4;

    for (int machine = 1; machine <= machines; machine++) {
        printf("Machine %d:", machine);
        for (int box = 1; box <= boxes; box++) {
            printf(" box %d", box);
        }
        printf("\n");
    }

    printf("All checked\n");
    return 0;
}
