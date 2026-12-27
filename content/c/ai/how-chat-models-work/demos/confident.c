#include <stdio.h>

int main(void) {
    const char *next[3] = {"eight", "nine", "ten"};
    int seen[3] = {1, 18, 1};
    int all = seen[0] + seen[1] + seen[2];

    int best = 0;
    for (int i = 0; i < 3; i++) {
        printf("\"The branch opens at %s\": %.2f\n", next[i], (double)seen[i] / all);
        if (seen[i] > seen[best]) {
            best = i;
        }
    }
    printf("The model says: %s\n", next[best]);
    printf("The sign on the door says: ten\n");
    return 0;
}
