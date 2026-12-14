#include <stdio.h>
#include <string.h>

int main(void) {
    int n = 0;
    char first[20] = "";
    char name[20] = "";

    scanf("%d", &n);
    scanf("%19s", first);
    // Read the other names, one after the other. Keep the earliest one in first.

    printf("First: %s\n", name);
    return 0;
}
