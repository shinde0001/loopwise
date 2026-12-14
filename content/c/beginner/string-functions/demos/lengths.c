#include <stdio.h>
#include <string.h>

int main(void) {
    char name[20] = "Nora";

    printf("size %zu, length %zu\n", sizeof name, strlen(name));
    return 0;
}
