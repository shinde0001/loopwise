#include <stdio.h>

void show_menu(void) {
    printf("1 Hours, 2 Help, 0 End\n");
}

void show_hours(void) {
    printf("Open from 8 to 18\n");
}

void show_help(void) {
    printf("Please call 4711\n");
}

int main(void) {
    int choice = 0;

    show_menu();
    while (scanf("%d", &choice) == 1 && choice != 0) {
        switch (choice) {
            case 1:
                show_hours();
                break;
            case 2:
                show_help();
                break;
            default:
                printf("Unknown choice\n");
                break;
        }
        show_menu();
    }

    printf("Goodbye\n");
    return 0;
}
