#include <stdio.h>
#include <stdlib.h>

int main(void) {
    printf("%d\n", atoi("0"));
    printf("%d\n", atoi("zero"));
    printf("%d\n", atoi("12OO"));
    return 0;
}
