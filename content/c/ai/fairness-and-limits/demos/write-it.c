#include <stdio.h>

struct result { int slips, right; };

int main(void) {
    const char *names[] = {"morning desk", "evening desk", "post"};
    struct result groups[] = {{400, 392}, {80, 76}, {20, 14}};
    int slips = 0, right = 0;
    float best = 0, worst = 100;

    for (int g = 0; g < 3; g++) {
        float percent = 100.0f * groups[g].right / groups[g].slips;
        printf("%-13s %5.1f percent of %d\n", names[g], percent, groups[g].slips);
        slips += groups[g].slips;
        right += groups[g].right;
        if (percent > best) {
            best = percent;
        }
        if (percent < worst) {
            worst = percent;
        }
    }
    printf("%-13s %5.1f percent of %d\n", "together", 100.0f * right / slips, slips);
    printf("gap between the groups: %.1f points\n", best - worst);
    return 0;
}
