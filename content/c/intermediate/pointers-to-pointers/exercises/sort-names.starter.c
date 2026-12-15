#include <stdio.h>
#include <string.h>

int main(void) {
    char store[10][20] = {""};
    const char *names[10];
    int n = 0;

    scanf("%d", &n);
    if (n < 1 || n > 10) {
        n = 1;
    }
    for (int i = 0; i < n; i++) {
        scanf("%19s", store[i]);
        names[i] = store[i];
    }

    // Sort names here. Swap the pointers, not the letters.

    for (int i = 0; i < n; i++) {
        printf("%s\n", names[i]);
    }
    printf("(store[0] is still %s)\n", store[0]);
    return 0;
}
