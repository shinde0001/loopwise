#include <stdio.h>

int main(void) {
    for (int machine = 1; machine <= 3; machine++) {
        for (int box = 1; box <= 4; machine++) {
            printf("Machine %d box %d\n", machine, box);
        }
    }
    return 0;
}
