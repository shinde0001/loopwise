#include <stdio.h>

int main(void) {
    int notes = 0;
    int result = 0;

    printf("How many notes?\n");
    result = scanf("%d", &notes);
    printf("Result: %d\n", result);
    printf("Notes: %d\n", notes);
    return 0;
}
