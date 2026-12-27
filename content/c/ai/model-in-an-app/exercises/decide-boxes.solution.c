#include <stdio.h>
#include <stdbool.h>

#define MOST_BOXES 12

/* True when the program may order without a person. */
bool may_order(float boxes) {
    return boxes >= 0 && boxes <= MOST_BOXES;
}

int main(void) {
    float boxes;
    if (scanf("%f", &boxes) != 1) {
        return 1;
    }
    if (may_order(boxes)) {
        printf("order %.0f\n", boxes);
    } else {
        printf("a person decides\n");
    }
    return 0;
}
