#include <stdio.h>

void show_check(void) {
    printf("- printer\n");
    printf("- notes\n");
    printf("- screen\n");
}

int main(void) {
    int machines = 0;
    scanf("%d", &machines);

    for (int machine = 1; machine <= machines; machine++) {
        printf("Machine %d\n", machine);
        show_check();
    }
    return 0;
}
