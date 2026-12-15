#include <stdio.h>

int main(void) {
    printf("This is line %d\n", __LINE__);
    printf("C standard: %ld\n", __STDC_VERSION__);
#ifdef __GNUC__
    printf("Built with gcc, version %d\n", __GNUC__);
#else
    printf("Built with another compiler\n");
#endif
    return 0;
}
