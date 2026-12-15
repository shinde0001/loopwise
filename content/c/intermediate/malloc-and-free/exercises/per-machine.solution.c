#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int machines = 0;
    if (scanf("%d", &machines) != 1 || machines < 1) {
        printf("No machines\n");
        return 1;
    }
    int *totals = calloc(machines, sizeof *totals);
    if (totals == NULL) {
        printf("Not enough memory\n");
        return 1;
    }

    int machine = 0;
    int amount = 0;
    while (scanf("%d %d", &machine, &amount) == 2) {
        if (machine >= 1 && machine <= machines) {
            totals[machine - 1] = totals[machine - 1] + amount;
        }
    }

    for (int m = 1; m <= machines; m++) {
        printf("Machine %d: %d\n", m, totals[m - 1]);
    }
    free(totals);
    return 0;
}
