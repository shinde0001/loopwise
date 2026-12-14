#include <stdio.h>

void add_bonus(int points) {
    points = points + 10;
}

int main(void) {
    int points = 100;

    add_bonus(points);
    printf("Points: %d\n", points);
    return 0;
}
