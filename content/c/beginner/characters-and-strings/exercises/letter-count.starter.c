#include <stdio.h>

int main(void) {
    char name[20] = "";
    int length = 0;

    scanf("%19s", name);
    // Walk through name until the end mark, and count.

    printf("%s: %d\n", name, length);
    return 0;
}
