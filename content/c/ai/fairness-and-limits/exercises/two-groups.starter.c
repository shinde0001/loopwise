#include <stdio.h>

int main(void) {
    int slips[2] = {0}, right[2] = {0};
    int group, ok;
    while (scanf("%d %d", &group, &ok) == 2) {
        if (group < 0 || group > 1) {
            continue;
        }
        /* Everybody lands in group 0. */
        slips[0]++;
        right[0] += ok;
    }
    for (int g = 0; g < 2; g++) {
        if (slips[g] == 0) {
            printf("group %d: no slips\n", g);
        } else {
            printf("group %d: %d of %d, %.1f percent\n", g, right[g], slips[g], 100.0 * right[g] / slips[g]);
        }
    }
    return 0;
}
