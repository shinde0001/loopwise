#include <stdio.h>

#define DEBUG 1

#if DEBUG
#define SHOW(v) printf("[line %d] %d\n", __LINE__, (v))
#else
#define SHOW(v) do { } while (0)
#endif

int main(void) {
    int amount = 180;
    int notes = amount / 50;
    SHOW(notes);
    printf("%d notes of 50\n", notes);
    return 0;
}
