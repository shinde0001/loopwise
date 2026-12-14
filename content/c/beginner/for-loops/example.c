#include <stdio.h>

int main(void) {
    int flashes = 5;

    for (int i = 1; i <= flashes; i++) {
        printf("Flash %d\n", i);
    }

    printf("Lamp off\n");
    return 0;
}
