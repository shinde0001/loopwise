#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int machines = 0;
    if (scanf("%d", &machines) != 1 || machines < 1) {
        printf("No machines\n");
        return 1;
    }
    // One total per machine, all starting at 0.

    int machine = 0;
    int amount = 0;
    while (scanf("%d %d", &machine, &amount) == 2) {
        // Add amount to the total of this machine (machines are numbered from 1).
    }

    for (int m = 1; m <= machines; m++) {
        printf("Machine %d: %d\n", m, 0);
    }
    return 0;
}
