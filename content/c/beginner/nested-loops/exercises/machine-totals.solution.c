#include <stdio.h>

int main(void) {
    int machines = 0;
    int boxes = 0;
    scanf("%d %d", &machines, &boxes);

    int all = 0;
    for (int machine = 1; machine <= machines; machine++) {
        int total = 0;
        for (int box = 1; box <= boxes; box++) {
            int notes = 0;
            scanf("%d", &notes);
            total = total + notes;
        }
        printf("Machine %d: %d\n", machine, total);
        all = all + total;
    }
    printf("All: %d\n", all);
    return 0;
}
