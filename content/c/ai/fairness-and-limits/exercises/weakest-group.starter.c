#include <stdio.h>

int main(void) {
    int slips, right, group = 0, weakest = 0;
    float lowest = 101;
    while (scanf("%d %d", &slips, &right) == 2) {
        group++;
        float percent = 100.0f * right / slips;
        if (percent > lowest || weakest == 0) {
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
