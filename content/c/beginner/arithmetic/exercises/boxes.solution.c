#include <stdio.h>

int main(void) {
    int envelopes = 135;
    int per_box = 24;
    int full = envelopes / per_box;
    int left = envelopes % per_box;

    printf("Envelopes: %d\n", envelopes);
    printf("Full boxes: %d\n", full);
    printf("Left: %d\n", left);
    return 0;
}
