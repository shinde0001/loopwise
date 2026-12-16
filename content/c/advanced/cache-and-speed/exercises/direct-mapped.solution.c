#include <stdio.h>

int main(void) {
    int slots;
    int reads;
    if (scanf("%d %d", &slots, &reads) != 2 || slots < 1 || slots > 64 || reads < 0 || reads > 1000) {
        return 1;
    }
    /* held[s] is the line in slot s, or -1. A line L lives in the slot L % slots. */
    int held[64];
    for (int s = 0; s < slots; s++) {
        held[s] = -1;
    }
    int misses = 0;
    for (int k = 0; k < reads; k++) {
        int index;
        if (scanf("%d", &index) != 1) {
            return 1;
        }
        int line = index * 4 / 64;
        if (held[line % slots] != line) {
            misses++;
            held[line % slots] = line;
        }
    }
    printf("%d\n", misses);
    return 0;
}
