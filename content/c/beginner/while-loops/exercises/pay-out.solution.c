#include <stdio.h>

int main(void) {
    int notes = 0;
    scanf("%d", &notes);

    while (notes > 0) {
        printf("One note\n");
        notes = notes - 1;
    }

    printf("Please take your cash\n");
    return 0;
}
