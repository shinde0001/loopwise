#include <stdio.h>

int main(void) {
    int machines = 0;
    int boxes = 0;
    scanf("%d %d", &machines, &boxes);

    for (int machine = 1; machine <= machines; machine++) {
        int total = 0;
        for (int box = 1; box <= boxes; box++) {
            int notes = 0;
            scanf("%d", &notes);
            total = total + notes;
        }

        if (total == 0) {
            printf("Machine %d: empty\n", machine);
        } else {
            printf("Machine %d: %d\n", machine, total);
        }
    }
    return 0;
}
