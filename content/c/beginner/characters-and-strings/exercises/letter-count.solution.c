#include <stdio.h>

int main(void) {
    char name[20] = "";
    int length = 0;

    scanf("%19s", name);
    while (name[length] != '\0') {
        length++;
    }
    printf("%s: %d\n", name, length);
    return 0;
}
