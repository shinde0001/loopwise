#include <stdio.h>

int main(void) {
    int i = 1;

    while (i <= 5) {
        printf("Flash %d\n", i);
        i++;
    }

    printf("Lamp off\n");
    return 0;
}
