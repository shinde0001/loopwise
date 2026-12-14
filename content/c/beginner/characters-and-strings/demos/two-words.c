#include <stdio.h>

int main(void) {
    char name[20] = "";

    scanf("%19s", name);
    printf("Hello, %s!\n", name);
    return 0;
}
