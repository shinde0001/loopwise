#include <stdio.h>

int main(void) {
    int n;
    int parts;
    scanf("%d %d", &n, &parts);
    for (int part = 0; part < parts; part++) {
        printf("Test %d:", part);
        // Print the numbers of the examples that belong to this part.
        printf("\n");
    }
    return 0;
}
