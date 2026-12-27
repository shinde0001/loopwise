#include <stdio.h>

enum { WINDOW = 4 };

int main(void) {
    int ring[WINDOW];
    int count = 0;
    int reading;
    while (scanf("%d", &reading) == 1) {
        ring[count % WINDOW] = reading;
        count++;
        // Find the highest value among the places that are filled.
        printf("%d\n", reading);
    }
    return 0;
}
