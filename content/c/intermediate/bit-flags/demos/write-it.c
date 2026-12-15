#include <stdio.h>

enum { LAMP_GREEN = 1 << 0, LAMP_RED = 1 << 1, BEEP = 1 << 2, LOCK = 1 << 3 };

void show(unsigned char command) {
    printf("command 0x%02X:", command);
    if (command & LAMP_GREEN) {
        printf(" green");
    }
    if (command & LAMP_RED) {
        printf(" red");
    }
    if (command & BEEP) {
        printf(" beep");
    }
    if (command & LOCK) {
        printf(" lock");
    }
    printf("\n");
}

int main(void) {
    unsigned char command = 0;
    command |= LAMP_GREEN;
    show(command);
    command |= BEEP | LOCK;
    show(command);
    command &= ~LAMP_GREEN;
    show(command);
    command ^= LAMP_RED | BEEP;
    show(command);
    return 0;
}
