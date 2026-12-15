#include <stdio.h>

int lowest(const int *p, const int *end) {
    int best = *p;

    for (p = p + 1; p < end; p++) {
        if (*p < best) {
            best = *p;
        }
    }
    return best;
}

int main(void) {
    int amounts[4] = {120, 40, 300, 75};

    printf("%d\n", lowest(amounts, amounts + 4));
    return 0;
}
