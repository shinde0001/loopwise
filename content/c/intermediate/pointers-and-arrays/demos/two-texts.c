#include <stdio.h>

int main(void) {
    char mine[] = "Nora";
    const char *shared = "Nora";

    mine[0] = 'D';
    shared = "Ben";
    printf("%s %s\n", mine, shared);
    return 0;
}
