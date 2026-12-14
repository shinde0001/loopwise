#include <stdio.h>

int main(void) {
    int x = 24000;
    int x2 = 5000;
    int z = 200;
    int tmp = x - x2 - z; // changed, do not touch!!
    printf("%d\n", tmp);
    return 0;
}
