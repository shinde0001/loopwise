#include <stdio.h>

int main(void) {
    char name[20];
    int balance = 0;
    int filled = sscanf("Ada 12OO", "%19s %d", name, &balance);
    printf("filled %d: %s has %d cents\n", filled, name, balance);
    return 0;
}
