#include <stdio.h>

int main(void) {
    int tokens = 6;
    int without = 0;
    int with = 0;
    for (int length = 1; length <= tokens; length++) {
        for (int t = 0; t < length; t++) {
            without++;
        }
        with++;
    }
    printf("lists calculated without memory: %d\n", without);
    printf("lists calculated with memory:    %d\n", with);
    return 0;
}
