#include <stdio.h>

int main(void) {
#if 0
    This is not C at all. The compiler never sees it.
    printf("old version\n"
#endif
    printf("Only this line is compiled\n");
    return 0;
}
