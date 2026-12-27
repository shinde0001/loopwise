#include <stdio.h>
#include <stdbool.h>

#define FEWEST 30
#define NEEDED 95.0f
#define LARGEST_GAP 3.0f

int main(void) {
    int slips, right, groups = 0;
    float best = 0, worst = 100;
    bool too_few = false;
    while (scanf("%d %d", &slips, &right) == 2) {
        groups++;
        if (slips < FEWEST) {
            too_few = true;
            continue;
        }
        float percent = 100.0f * right / slips;
        if (percent > best) {
            best = percent;
        }
        if (percent < worst) {
            worst = percent;
        }
    }
    if (groups == 0 || too_few) {
        printf("collect more slips\n");
    } else if (worst < NEEDED) {
        printf("stop: a group is below 95 percent\n");
    } else if (best - worst > LARGEST_GAP) {
        printf("stop: the gap is too large\n");
    } else {
        printf("release\n");
    }
    return 0;
}
