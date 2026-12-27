#include <stdio.h>

#define FEWEST 30

int main(void) {
    int slips, right, group = 0, weakest = 0;
    float lowest = 101;
    while (scanf("%d %d", &slips, &right) == 2) {
        group++;
        if (slips < FEWEST) {
            printf("group %d: only %d slips, too few to say\n", group, slips);
            continue;
        }
        float percent = 100.0f * right / slips;
        if (percent < lowest) {
            lowest = percent;
            weakest = group;
        }
    }
    if (weakest == 0) {
        printf("no result\n");
    } else {
        printf("weakest: group %d with %.1f percent\n", weakest, lowest);
    }
    return 0;
}
