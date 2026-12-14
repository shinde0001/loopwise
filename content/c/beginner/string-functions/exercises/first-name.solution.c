#include <stdio.h>
#include <string.h>

int main(void) {
    int n = 0;
    char first[20] = "";
    char name[20] = "";

    scanf("%d", &n);
    scanf("%19s", first);
    for (int i = 1; i < n; i++) {
        scanf("%19s", name);
        if (strcmp(name, first) < 0) {
            strcpy(first, name);
        }
    }
    printf("First: %s\n", first);
    return 0;
}
