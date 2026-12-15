#include <stdio.h>
#include <limits.h>

int main(void) {
    printf("char      %zu byte,  %d bits\n", sizeof(char), CHAR_BIT);
    printf("short     %zu bytes\n", sizeof(short));
    printf("int       %zu bytes\n", sizeof(int));
    printf("long      %zu bytes\n", sizeof(long));
    printf("long long %zu bytes\n", sizeof(long long));
    return 0;
}
