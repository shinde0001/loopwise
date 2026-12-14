#include <stdio.h>

int main(void) {
    int machines = 0;
    int boxes = 0;
    scanf("%d %d", &machines, &boxes);

    for (int machine = 1; machine <= machines; machine++) {
        for (int box = 1; box <= boxes; box++) {
            printf("Machine %d box %d\n", machine, box);
        }
    }
    return 0;
}
