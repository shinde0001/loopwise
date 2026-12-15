#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    const char *street = "Station Square";
    const char *town = "Lakeside";

    char *place = malloc(strlen(street) + 2 + strlen(town) + 1);
    if (place == NULL) {
        return 1;
    }
    strcpy(place, street);
    strcat(place, ", ");
    strcat(place, town);
    printf("%s\n", place);
    free(place);
    place = NULL;
    return 0;
}
