#include <stdio.h>

#define DEBUG

int main(void) {
#if DEBUG
    printf("Debug build\n");
#endif
    printf("Fee: 20\n");
    return 0;
}
