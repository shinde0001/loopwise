#include <stdio.h>

int main(void) {
    int notes = 0;
    scanf("%d", &notes);

    int size;
    for (size = 2; size < notes; size++) {
        if (notes % size == 0) {
            break;
        }
    }

    printf("Bundle: %d\n", size);
    return 0;
}
