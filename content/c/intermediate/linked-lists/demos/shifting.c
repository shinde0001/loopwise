#include <stdio.h>

int main(void) {
    int tickets[5] = {101, 102, 103, 104, 105};
    int count = 5;
    int leaving = 1;
    int moved = 0;
    for (int i = leaving; i < count - 1; i++) {
        tickets[i] = tickets[i + 1];
        moved++;
    }
    count--;
    printf("Waiting:");
    for (int i = 0; i < count; i++) {
        printf(" %d", tickets[i]);
    }
    printf("\n%d tickets moved\n", moved);
    return 0;
}
