#include <stdio.h>

int main(void) {
    int notes = 90;
    int low = 10;
    int high = 40;

    printf("%d\n", low < notes < high);
    return 0;
}
