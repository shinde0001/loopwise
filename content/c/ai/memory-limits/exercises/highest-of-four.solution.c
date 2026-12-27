#include <stdio.h>

enum { WINDOW = 4 };

int main(void) {
    int ring[WINDOW];
    int count = 0;
    int reading;
    while (scanf("%d", &reading) == 1) {
        ring[count % WINDOW] = reading;
        count++;
        int filled = count < WINDOW ? count : WINDOW;
        int highest = ring[0];
        for (int i = 1; i < filled; i++) {
            if (ring[i] > highest) {
                highest = ring[i];
            }
        }
        printf("%d\n", highest);
    }
    return 0;
}
