#include <stdio.h>

#define LEVEL 1

int main(void) {
#if LEVEL >= 2
    printf("Every detail\n");
#elif LEVEL == 1
    printf("Short report\n");
#else
    printf("No report\n");
#endif
    printf("Done\n");
    return 0;
}
