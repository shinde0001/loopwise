#include <stdio.h>

int main(void) {
    int readings[6] = {30, 31, 29, 30, 38, 37};
    int ring[3] = {0, 0, 0};
    int place = 0;
    for (int m = 0; m < 6; m++) {
        ring[place] = readings[m];
        place = (place + 1) % 3;
    }
    printf("the ring holds %d %d %d\n", ring[0], ring[1], ring[2]);
    printf("the next reading goes to place %d\n", place);
    return 0;
}
