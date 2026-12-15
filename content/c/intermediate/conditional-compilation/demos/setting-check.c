#include <stdio.h>

#define NOTE 30

#if NOTE != 20 && NOTE != 50
#error "NOTE must be 20 or 50"
#endif

int main(void) {
    printf("Notes of %d\n", NOTE);
    return 0;
}
