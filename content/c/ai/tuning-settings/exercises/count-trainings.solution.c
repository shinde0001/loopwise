#include <stdio.h>

int main(void) {
    int rates, epochs, sizes, seconds;
    if (scanf("%d %d %d %d", &rates, &epochs, &sizes, &seconds) != 4) {
        return 1;
    }
    int trainings = rates * epochs * sizes;
    printf("%d trainings, %d seconds\n", trainings, trainings * seconds);
    return 0;
}
