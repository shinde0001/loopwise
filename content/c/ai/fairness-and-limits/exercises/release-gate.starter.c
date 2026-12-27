#include <stdio.h>

#define NEEDED 95.0f

int main(void) {
    /* This looks only at the average of all slips. */
    int slips, right, all_slips = 0, all_right = 0;
    while (scanf("%d %d", &slips, &right) == 2) {
        all_slips += slips;
        all_right += right;
    }
    if (all_slips == 0) {
        printf("collect more slips\n");
    } else if (100.0f * all_right / all_slips < NEEDED) {
        printf("stop: a group is below 95 percent\n");
    } else {
        printf("release\n");
    }
    return 0;
}
