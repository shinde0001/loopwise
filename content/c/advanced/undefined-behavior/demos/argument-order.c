#include <stdio.h>

int next(void) {
    static int last = 0;
    last++;
    return last;
}

int main(void) {
    printf("%d %d %d\n", next(), next(), next());
    return 0;
}
