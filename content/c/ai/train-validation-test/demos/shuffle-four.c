#include <stdio.h>

int main(void) {
    int order[4] = {0, 1, 2, 3};
    int chosen[3] = {1, 0, 1};      /* what the generator gave */
    int step = 0;
    for (int i = 3; i > 0; i--) {
        int j = chosen[step];
        step++;
        int keep = order[i];
        order[i] = order[j];
        order[j] = keep;
    }
    printf("%d %d %d %d\n", order[0], order[1], order[2], order[3]);
    return 0;
}
