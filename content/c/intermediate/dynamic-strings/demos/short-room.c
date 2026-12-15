#include <stdio.h>

int main(void) {
    char name[20];

    snprintf(name, sizeof name, "%s", "Alexandra Montgomery-Okafor");
    printf("Good morning, %s.\n", name);
    return 0;
}
